import { BMConfig, BMSusunItem, BMBacaItem, BMPilihItem, BMSalinItem, WorksheetData, AppSettings } from '../types';
import { BM_SUSUN_POOL, BM_READING_PASSAGES, BM_PILIH_POOL, BM_SALIN_THEMES } from '../data/bmCuratedData';
import { generateWorksheetId, getCurrentDateFormatted, getCurrentTimeFormatted } from './idGenerator';

// Shuffle helper
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 1. Susun Perkataan Generator
export function generateBMSusunPerkataan(settings?: AppSettings): WorksheetData {
  const count = settings?.spacing === 'spacious' ? 4 : 5;
  const shuffledPool = shuffleArray(BM_SUSUN_POOL);
  const selected = shuffledPool.slice(0, count);

  const items: BMSusunItem[] = selected.map((item, idx) => ({
    id: `susun_${idx + 1}`,
    scrambledWords: shuffleArray(item.scrambled),
    fullSentence: item.original,
  }));

  return {
    id: generateWorksheetId(),
    subject: 'bm',
    exerciseType: 'bm_susun',
    title: 'BAHASA MELAYU',
    subtitle: 'SUSUN PERKATAAN MENJADI AYAT',
    instructions: 'Susun perkataan-perkataan di bawah supaya menjadi ayat yang betul dan lengkap.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: 'Susun Perkataan (Baku)',
    content: { items },
  };
}

// 2. Baca & Faham Generator
export function generateBMBacaFaham(config?: BMConfig): WorksheetData {
  let content: BMBacaItem;
  let summaryTitle = '';

  if (config?.customPassage && config.customPassage.story && config.customPassage.questions?.length > 0) {
    content = {
      title: config.customPassage.title || 'Petikan Pemahaman',
      story: config.customPassage.story,
      questions: config.customPassage.questions.slice(0, 5).map((q, idx) => ({
        id: q.id || `q_${idx + 1}`,
        question: q.question,
        sampleAnswer: q.sampleAnswer,
      })),
    };
    summaryTitle = content.title;
  } else {
    const randomPassage = BM_READING_PASSAGES[Math.floor(Math.random() * BM_READING_PASSAGES.length)];
    content = {
      title: randomPassage.title,
      story: randomPassage.story,
      questions: randomPassage.questions.map(q => ({
        id: q.id,
        question: q.question,
        sampleAnswer: q.sampleAnswer,
      })),
    };
    summaryTitle = randomPassage.title;
  }

  return {
    id: generateWorksheetId(),
    subject: 'bm',
    exerciseType: 'bm_baca',
    title: 'BAHASA MELAYU',
    subtitle: 'BACA DAN FAHAM',
    instructions: 'Baca petikan di bawah dengan teliti, kemudian jawab semua soalan pemahaman.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Petikan: ${summaryTitle}`,
    content,
  };
}

// 3. Pilih Jawapan Generator
export function generateBMPilihJawapan(settings?: AppSettings): WorksheetData {
  const count = settings?.spacing === 'spacious' ? 6 : 8;
  const shuffled = shuffleArray(BM_PILIH_POOL);
  const selected = shuffled.slice(0, count);

  const items: BMPilihItem[] = selected.map((q, idx) => {
    // Determine the correct answer text
    const correctOption = q.options.find(o => o.label === q.answer) || q.options[0];
    const correctText = correctOption.text;

    // Shuffle options texts
    const shuffledTexts = shuffleArray(q.options.map(o => o.text));
    const labels: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
    
    let newAnswerLabel: 'A' | 'B' | 'C' | 'D' = 'A';
    const newOptions = shuffledTexts.map((text, oIdx) => {
      const label = labels[oIdx];
      if (text === correctText) {
        newAnswerLabel = label;
      }
      return { label, text };
    });

    return {
      id: `pilih_${idx + 1}`,
      question: q.question,
      options: newOptions,
      answer: newAnswerLabel,
    };
  });

  return {
    id: generateWorksheetId(),
    subject: 'bm',
    exerciseType: 'bm_pilih',
    title: 'BAHASA MELAYU',
    subtitle: 'TATABAHASA • PILIH JAWAPAN',
    instructions: 'Bulatkan jawapan yang paling sesuai dan tuliskan jawapan pada ruang yang disediakan.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: 'Pilihan Jawapan Tatabahasa',
    content: { items },
  };
}

// 4. Salin Ayat Generator
export function generateBMSalinAyat(
  configOrSentences?: BMConfig | string[],
  customSentences?: string[],
  settings?: AppSettings
): WorksheetData {
  let sentencesToUse: string[] = [];

  if (Array.isArray(configOrSentences) && configOrSentences.length > 0) {
    sentencesToUse = configOrSentences.filter(s => s.trim().length > 0).slice(0, 5);
  } else if (customSentences && customSentences.length > 0) {
    sentencesToUse = customSentences.filter(s => s.trim().length > 0).slice(0, 5);
  } else if (typeof configOrSentences === 'object' && configOrSentences !== null) {
    const cfg = configOrSentences as BMConfig;
    if (cfg.sentences && cfg.sentences.length > 0) {
      sentencesToUse = cfg.sentences.filter(s => s.trim().length > 0).slice(0, 5);
    } else if (cfg.manualSentences && cfg.manualSentences.length > 0) {
      sentencesToUse = cfg.manualSentences.filter(s => s.trim().length > 0).slice(0, 5);
    }
  }

  if (sentencesToUse.length === 0) {
    // Auto curated theme
    const themeSet = BM_SALIN_THEMES[Math.floor(Math.random() * BM_SALIN_THEMES.length)];
    sentencesToUse = themeSet.sentences.slice(0, 5);
  }

  const items: BMSalinItem[] = sentencesToUse.map((sentence, idx) => ({
    id: `salin_${idx + 1}`,
    sentence,
  }));

  return {
    id: generateWorksheetId(),
    subject: 'bm',
    exerciseType: 'bm_salin',
    title: 'BAHASA MELAYU',
    subtitle: 'LATIHAN SALIN AYAT',
    instructions: 'Salin semula ayat-ayat di bawah dengan tulisan yang kemas, cantik dan betul.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Salin Ayat (${items.length} ayat)`,
    content: { items },
  };
}
