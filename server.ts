import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Lazy-initialized Gemini instance
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!process.env.GEMINI_API_KEY) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// Health check endpoint
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "JELAS Worksheet Generator" });
});

// Helper to generate with retry and fallback models
async function generateSentencesWithGemini(ai: GoogleGenAI, prompt: string, count: number): Promise<string[] | null> {
  const candidateModels = ["gemini-3.7-flash", "gemini-3.1-flash-lite"];
  
  for (const model of candidateModels) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.STRING,
              description: "Ayat Bahasa Melayu baku untuk latihan sekolah rendah",
            },
          },
        },
      });

      const parsed = JSON.parse(response.text || "[]");
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, count);
      }
    } catch (err: any) {
      console.warn(`Attempt with ${model} failed:`, err?.message || err);
      // Try next model if available
    }
  }
  return null;
}

// Helper for timeout
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms)),
  ]);
}

// AI Passage & Questions Generator helper
async function generatePassageWithGemini(ai: GoogleGenAI, topic: string): Promise<any | null> {
  const candidateModels = ["gemini-3.7-flash", "gemini-3.1-flash-lite"];
  const prompt = `Anda ialah guru pakar Bahasa Melayu Sekolah Rendah di Malaysia. Sila bina 1 petikan pemahaman yang ringkas dan sesuai untuk murid sekolah rendah (anggaran 60 hingga 90 patah perkataan, 2 perenggan) mengenai topik: "${topic}".
Seterusnya, bina TEPAT 5 soalan pemahaman.
PENTING: Setiap jawapan bagi soalan 1 hingga 5 MESTILAH boleh didapati secara terus dan eksplisit daripada ayat di dalam petikan. Gunakan kata tanya yang jelas (Apakah, Siapakah, Di manakah, Bilakah, Mengapakah, Bagaimanakah).
Sila pulangkan dalam format JSON yang mengandungi title, story, dan questions (5 soalan).`;

  for (const model of candidateModels) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                title: {
                  type: Type.STRING,
                  description: "Tajuk petikan pemahaman Bahasa Melayu",
                },
                story: {
                  type: Type.STRING,
                  description: "Isi petikan pemahaman 2 perenggan",
                },
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      question: {
                        type: Type.STRING,
                        description: "Soalan pemahaman yang jawapannya ada dalam petikan",
                      },
                      sampleAnswer: {
                        type: Type.STRING,
                        description: "Jawapan lengkap yang dipetik terus dari petikan",
                      },
                    },
                    required: ["id", "question", "sampleAnswer"],
                  },
                  description: "Tepat 5 soalan pemahaman",
                },
              },
              required: ["title", "story", "questions"],
            },
          },
        }),
        6000
      );

      const parsed = JSON.parse(response.text || "{}");
      if (parsed.title && parsed.story && Array.isArray(parsed.questions) && parsed.questions.length >= 3) {
        return parsed;
      }
    } catch (err: any) {
      console.warn(`Attempt with ${model} for passage failed or timed out:`, err?.message || err);
    }
  }
  return null;
}

// Fallback curated passages library for instant offline/high-demand tolerance
const TOPIC_PASSAGES: Record<string, any> = {
  hobi: {
    title: "Hobi Membaca Buku Cerita",
    story: "Faizal mempunyai hobi membaca buku cerita pada masa lapang. Dia sering meminjam buku cerita dari perpustakaan sekolah pada setiap hari Rabu.\n\nBuku kegemaran Faizal ialah kisah pengembaraan haiwan yang menarik. Amalan membaca ini membantunya menambah kosa kata baharu dan menulis karangan dengan lebih cemerlang.",
    questions: [
      { id: "q1", question: "Apakah hobi Faizal pada masa lapang?", sampleAnswer: "Membaca buku cerita." },
      { id: "q2", question: "Bilakah Faizal meminjam buku dari perpustakaan sekolah?", sampleAnswer: "Pada setiap hari Rabu." },
      { id: "q3", question: "Apakah jenis buku kegemaran Faizal?", sampleAnswer: "Kisah pengembaraan haiwan." },
      { id: "q4", question: "Bagaimanakah amalan membaca membantu Faizal dalam pelajarannya?", sampleAnswer: "Membantunya menambah kosa kata dan menulis karangan dengan cemerlang." },
      { id: "q5", question: "Di manakah Faizal meminjam buku cerita?", sampleAnswer: "Di perpustakaan sekolah." },
    ],
  },
  kucing: {
    title: "Si Comel Kucing Kesayangan Aina",
    story: "Aina mempunyai seekor kucing peliharaan bernama Si Comel. Si Comel mempunyai bulu yang lebat berwarna putih dan ekor yang panjang.\n\nPada setiap pagi, Aina memberi Si Comel makan biskut kucing dan minum susu segar. Pada waktu petang pula, Aina suka bermain bola kecil bersama Si Comel di ruang tamu rumahnya.",
    questions: [
      { id: "q1", question: "Siapakah nama kucing peliharaan Aina?", sampleAnswer: "Si Comel." },
      { id: "q2", question: "Apakah warna bulu Si Comel?", sampleAnswer: "Berwarna putih." },
      { id: "q3", question: "Apakah makanan yang diberikan oleh Aina kepada Si Comel pada waktu pagi?", sampleAnswer: "Biskut kucing dan susu segar." },
      { id: "q4", question: "Bilakah Aina bermain bola kecil bersama Si Comel?", sampleAnswer: "Pada waktu petang." },
      { id: "q5", question: "Di manakah Aina dan Si Comel bermain bersama-sama?", sampleAnswer: "Di ruang tamu rumahnya." },
    ],
  },
  keluarga: {
    title: "Berkelah di Tepi Pantai",
    story: "Pada hari Ahad yang lalu, Danish dan keluarganya pergi berkelah di Pantai Port Dickson. Ayah Danish memandu kereta dengan berhati-hati menuju ke sana.\n\nSetibanya di pantai, Danish dan adiknya membina istana pasir yang cantik. Ibu mereka pula menghidangkan nasi lemak dan buah tembikai yang manis untuk dinikmati bersama-sama.",
    questions: [
      { id: "q1", question: "Bilakah Danish dan keluarganya pergi berkelah di pantai?", sampleAnswer: "Pada hari Ahad yang lalu." },
      { id: "q2", question: "Di manakah lokasi pantai tempat mereka berkelah?", sampleAnswer: "Pantai Port Dickson." },
      { id: "q3", question: "Apakah aktiviti yang dilakukan oleh Danish dan adiknya di pantai?", sampleAnswer: "Membina istana pasir yang cantik." },
      { id: "q4", question: "Apakah makanan yang dihidangkan oleh ibu Danish?", sampleAnswer: "Nasi lemak dan buah tembikai yang manis." },
      { id: "q5", question: "Siapakah yang memandu kereta ke Pantai Port Dickson?", sampleAnswer: "Ayah Danish." },
    ],
  },
  sekolah: {
    title: "Hari Sukan Sekolah Saya",
    story: "Sekolah Kebangsaan Mawar telah mengadakan temasya Hari Sukan pada hari Sabtu. Ramai ibu bapa hadir untuk memberi sokongan kepada anak-anak mereka.\n\nIrfan menyertai acara larian 100 meter dan berjaya memenangi pingat emas. Murid-murid berasa sangat gembira kerana Rumah Merah dinobatkan sebagai juara keseluruhan temasya sukan.",
    questions: [
      { id: "q1", question: "Apakah temasya yang diadakan di Sekolah Kebangsaan Mawar?", sampleAnswer: "Temasya Hari Sukan." },
      { id: "q2", question: "Bilakah temasya sukan tersebut diadakan?", sampleAnswer: "Pada hari Sabtu." },
      { id: "q3", question: "Apakah acara sukan yang disertai oleh Irfan?", sampleAnswer: "Acara larian 100 meter." },
      { id: "q4", question: "Apakah pingat yang berjaya dimenangi oleh Irfan?", sampleAnswer: "Pingat emas." },
      { id: "q5", question: "Rumah sukan manakah yang dinobatkan sebagai juara keseluruhan?", sampleAnswer: "Rumah Merah." },
    ],
  },
};

function getCuratedPassageForTopic(topic: string) {
  const lower = topic.toLowerCase();
  if (lower.includes("hobi") || lower.includes("baca") || lower.includes("buku")) {
    return TOPIC_PASSAGES.hobi;
  }
  if (lower.includes("kucing") || lower.includes("haiwan") || lower.includes("pet")) {
    return TOPIC_PASSAGES.kucing;
  }
  if (lower.includes("keluarga") || lower.includes("pantai") || lower.includes("berkelah") || lower.includes("rumah")) {
    return TOPIC_PASSAGES.keluarga;
  }
  if (lower.includes("sekolah") || lower.includes("sukan") || lower.includes("lari") || lower.includes("murid")) {
    return TOPIC_PASSAGES.sekolah;
  }
  return TOPIC_PASSAGES.hobi;
}

// AI Passage endpoint for Bahasa Melayu Baca & Faham
app.post("/api/generate-passage", async (req, res) => {
  const { topic = "Hobi" } = req.body;

  try {
    const ai = getAI();

    if (ai) {
      const generated = await generatePassageWithGemini(ai, topic);
      if (generated) {
        return res.json({
          success: true,
          source: "gemini",
          passage: generated,
        });
      }
    }

    // Fallback if AI unavailable or offline
    const fallback = getCuratedPassageForTopic(topic);
    return res.json({
      success: true,
      source: "curated_fallback",
      passage: fallback,
    });
  } catch (error: any) {
    console.warn("AI Passage generation error caught:", error?.message || error);
    const fallback = getCuratedPassageForTopic(topic);
    return res.json({
      success: true,
      source: "fallback_on_error",
      passage: fallback,
    });
  }
});
app.post("/api/generate-sentences", async (req, res) => {
  const { topic = "umum", count = 5 } = req.body;
  
  // Curated theme matching fallbacks
  const themeFallbacks: Record<string, string[]> = {
    sekolah: [
      "Murid-murid memberi salam kepada guru dengan sopan.",
      "Aiman rajin membaca buku cerita di perpustakaan.",
      "Kami menjaga kebersihan bilik darjah setiap hari.",
      "Cikgu mengajar kami mengeja perkataan dengan betul.",
      "Siti menyusun buku teks di atas meja dengan kemas."
    ],
    keluarga: [
      "Saya sangat sayang akan ibu dan ayah saya.",
      "Kami sekeluarga makan malam bersama-sama di meja.",
      "Kakak menolong ibu melipat pakaian yang bersih.",
      "Ayah membawa kami bersiar-siar di taman bunga.",
      "Adik tidur awal pada setiap malam agar sihat."
    ],
    haiwan: [
      "Kucing comel itu suka makan ikan goreng yang segar.",
      "Burung berkicau riang di atas dahan pokok yang rendang.",
      "Ayam jantan berkokok pada waktu awal pagi.",
      "Ikan berenang dengan lincah di dalam kolam jernih.",
      "Kura-kura berjalan perlahan di tepi rumput hijau."
    ],
    alam: [
      "Pokok bunga raya ialah bunga kebangsaan Malaysia.",
      "Kita dilarang membuang sampah ke dalam sungai.",
      "Taman sains sekolah kami sangat indah dan menghijau.",
      "Hujan lebat menyirami tumbuhan di halaman rumah.",
      "Udara di kawasan pergunungan itu sangat segar."
    ],
    default: [
      "Ali suka membaca buku cerita pada waktu lapang.",
      "Ibu memasak lauk yang enak di dapur.",
      "Murid-murid beratur dengan tertib sebelum masuk ke kelas.",
      "Pak Cik Samad menyiram pokok bunga di halaman rumah.",
      "Kami menjaga kebersihan sekolah bersama-sama."
    ]
  };

  const getSmartFallback = (topicStr: string, n: number) => {
    const lower = topicStr.toLowerCase();
    let picked = themeFallbacks.default;
    if (lower.includes("sekolah") || lower.includes("murid") || lower.includes("belajar")) {
      picked = themeFallbacks.sekolah;
    } else if (lower.includes("keluarga") || lower.includes("ibu") || lower.includes("ayah") || lower.includes("rumah")) {
      picked = themeFallbacks.keluarga;
    } else if (lower.includes("haiwan") || lower.includes("kucing") || lower.includes("burung")) {
      picked = themeFallbacks.haiwan;
    } else if (lower.includes("alam") || lower.includes("bunga") || lower.includes("taman") || lower.includes("pokok")) {
      picked = themeFallbacks.alam;
    }
    return picked.slice(0, n);
  };

  try {
    const ai = getAI();

    if (!ai) {
      return res.json({
        success: true,
        source: "curated_fallback",
        sentences: getSmartFallback(topic, count),
      });
    }

    const prompt = `Hasilkan ${count} ayat tunggal atau ayat majmuk ringkas Bahasa Melayu baku untuk murid sekolah rendah (Tahun 1 hingga 3) mengenai tema "${topic}". 
Syarat ketat:
1. Bahasa Melayu Malaysia yang baku, betul ejaan, dan tatabahasa tepat.
2. Sesuai untuk latihan salin ayat murid sekolah rendah (panjang 5 hingga 9 patah perkataan setiap ayat).
3. Tiada bahasa pasar atau slanga.
4. Pulangkan senarai ayat dalam format JSON.`;

    const sentences = await generateSentencesWithGemini(ai, prompt, count);

    if (sentences && sentences.length > 0) {
      return res.json({
        success: true,
        source: "gemini",
        sentences,
      });
    }

    // If Gemini model is unavailable / high demand, gracefully return smart topic curated fallback
    return res.json({
      success: true,
      source: "curated_fallback",
      sentences: getSmartFallback(topic, count),
    });
  } catch (error: any) {
    console.warn("AI Generation error caught, using fallback:", error?.message || error);
    return res.json({
      success: true,
      source: "fallback_on_error",
      sentences: getSmartFallback(topic, count),
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`JELAS Server running at http://localhost:${PORT}`);
  });
}

startServer();
