export interface BMSentenceSet {
  id: string;
  theme: string;
  sentences: string[];
}

export interface BMReadingPassage {
  id: string;
  theme: string;
  title: string;
  story: string;
  questions: {
    id: string;
    question: string;
    sampleAnswer: string;
  }[];
}

export interface BMChoiceQuestion {
  id: string;
  category: string;
  question: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  answer: string;
}

// 1. Curated Sets for Susun Perkataan
export const BM_SUSUN_POOL: { original: string; scrambled: string[] }[] = [
  {
    original: "Zainab pergi ke sekolah pada setiap pagi.",
    scrambled: ["sekolah", "Zainab", "ke", "pergi", "pagi", "pada", "setiap"]
  },
  {
    original: "Ibu menanam pokok bunga di halaman rumah.",
    scrambled: ["di", "menanam", "Ibu", "halaman", "bunga", "pokok", "rumah"]
  },
  {
    original: "Ahmad membaca buku cerita di perpustakaan sekolah.",
    scrambled: ["membaca", "sekolah", "Ahmad", "perpustakaan", "buku", "di", "cerita"]
  },
  {
    original: "Murid-murid beratur dengan tertib di kantin.",
    scrambled: ["dengan", "di", "kantin", "Murid-murid", "tertib", "beratur"]
  },
  {
    original: "Pak Cik Samad menyiram sayur-sayuran di kebun.",
    scrambled: ["kebun", "menyiram", "Pak Cik Samad", "di", "sayur-sayuran"]
  },
  {
    original: "Siti mencuci pinggan mangkuk selepas makan malam.",
    scrambled: ["pinggan mangkuk", "Siti", "selepas", "makan malam", "mencuci"]
  },
  {
    original: "Cikgu Nurul mengajar mata pelajaran Sains dengan seronok.",
    scrambled: ["mengajar", "Cikgu Nurul", "dengan", "Sains", "seronok", "mata pelajaran"]
  },
  {
    original: "Kami bermain bola sepak di padang awam.",
    scrambled: ["bola sepak", "padang", "bermain", "Kami", "awam", "di"]
  },
  {
    original: "Kucing comel itu tidur di bawah meja kayu.",
    scrambled: ["di", "tidur", "kayu", "Kucing", "bawah", "comel itu", "meja"]
  },
  {
    original: "Ayah memandu kereta baharu ke tempat kerja.",
    scrambled: ["kerja", "memandu", "tempat", "baharu", "Ayah", "kereta", "ke"]
  },
  {
    original: "Amirah menolong ibu melipat baju yang bersih.",
    scrambled: ["melipat", "ibu", "bersih", "Amirah", "baju", "menolong", "yang"]
  },
  {
    original: "Semua murid menjaga kebersihan kawasan sekolah bersama-sama.",
    scrambled: ["kawasan", "menjaga", "bersama-sama", "Semua murid", "sekolah", "kebersihan"]
  }
];

// 2. Curated Reading Comprehension Passages with exactly 5 questions
export const BM_READING_PASSAGES: BMReadingPassage[] = [
  {
    id: 'bm_petikan_1',
    theme: 'Keluarga & Rumah',
    title: 'Aktiviti Hujung Minggu Keluarga Aiman',
    story: `Pada hari Sabtu yang lalu, Aiman dan keluarganya meluangkan masa bersama-sama di rumah. Ayah Aiman, Encik Razak, membersihkan longkang di sekeliling rumah agar air mengalir lancar. Ibu Aiman, Puan Salmah, pula menanam anak pokok bunga ros di halaman rumah.\n\nAiman dan adiknya, Anis, membantu ibu bapa mereka dengan menyapu daun-daun kering yang berguguran. Setelah selesai bergotong-royong, Puan Salmah menyediakan minuman teh o panas dan kuih karipap yang enak. Mereka sekeluarga berasa sangat gembira kerana rumah mereka kini kelihatan bersih dan ceria.`,
    questions: [
      {
        id: 'q1',
        question: 'Bilakah Aiman dan keluarganya meluangkan masa bersama-sama di rumah?',
        sampleAnswer: 'Pada hari Sabtu yang lalu.'
      },
      {
        id: 'q2',
        question: 'Apakah yang dilakukan oleh Encik Razak semasa gotong-royong?',
        sampleAnswer: 'Encik Razak membersihkan longkang di sekeliling rumah.'
      },
      {
        id: 'q3',
        question: 'Bagaimanakah Aiman dan adiknya membantu ibu bapa mereka?',
        sampleAnswer: 'Mereka membantu dengan menyapu daun-daun kering yang berguguran.'
      },
      {
        id: 'q4',
        question: 'Apakah hidangan yang disediakan oleh Puan Salmah selepas selesai bergotong-royong?',
        sampleAnswer: 'Puan Salmah menyediakan minuman teh o panas dan kuih karipap.'
      },
      {
        id: 'q5',
        question: 'Mengapakah mereka sekeluarga berasa sangat gembira?',
        sampleAnswer: 'Kerana rumah mereka kini kelihatan bersih dan ceria.'
      }
    ]
  },
  {
    id: 'bm_petikan_2',
    theme: 'Sekolah & Sahabat',
    title: 'Amalan Membaca di Perpustakaan',
    story: `Haziq ialah seorang murid Tahun 3 Arif di Sekolah Kebangsaan Seri Melati. Dia sangat gemar membaca pelbagai jenis bahan bacaan seperti buku cerita, majalah kanak-kanak, dan ensiklopedia sains. Setiap waktu rehat, Haziq akan pergi ke perpustakaan sekolah bersama rakan karibnya, Farhan.\n\nDi perpustakaan, suasana sangat tenang dan selesa. Murid-murid mematuhi peraturan dengan tidak membuat bising semasa membaca. Cikgu Halim, guru perpustakaan, selalu memuji Haziq kerana telah meminjam dan membaca lebih daripada dua puluh buah buku pada bulan ini. Haziq bercita-cita mahu menjadi seorang penulis buku apabila dewasa kelak.`,
    questions: [
      {
        id: 'q1',
        question: 'Di manakah Haziq bersekolah dan apakah kelasnya?',
        sampleAnswer: 'Haziq bersekolah di Sekolah Kebangsaan Seri Melati dalam kelas Tahun 3 Arif.'
      },
      {
        id: 'q2',
        question: 'Apakah bahan bacaan yang gemar dibaca oleh Haziq?',
        sampleAnswer: 'Buku cerita, majalah kanak-kanak, dan ensiklopedia sains.'
      },
      {
        id: 'q3',
        question: 'Siapakah yang menemani Haziq pergi ke perpustakaan pada setiap waktu rehat?',
        sampleAnswer: 'Rakan karibnya, Farhan.'
      },
      {
        id: 'q4',
        question: 'Mengapakah Cikgu Halim memuji Haziq?',
        sampleAnswer: 'Kerana Haziq telah meminjam dan membaca lebih daripada dua puluh buah buku.'
      },
      {
        id: 'q5',
        question: 'Apakah cita-cita Haziq apabila dia dewasa kelak?',
        sampleAnswer: 'Haziq bercita-cita mahu menjadi seorang penulis buku.'
      }
    ]
  },
  {
    id: 'bm_petikan_3',
    theme: 'Kesihatan & Kebersihan',
    title: 'Menjaga Kesihatan Diri',
    story: `Kesihatan diri amat penting untuk memastikan badan kita sentiasa cergas dan minda kita cerdas. Setiap pagi, kita digalakkan untuk bersarapan sebelum pergi ke sekolah. Makanan seperti telur rebus, roti bijirin, dan susu segar memberikan tenaga sepanjang hari.\n\nSelain itu, kita perlu membasuh tangan menggunakan sabun dan air bersih sebelum makan serta selepas keluar dari tandas. Kita juga disarankan bersenam sekurang-kurangnya tiga kali seminggu untuk mengeluarkan peluh. Tidur yang cukup selama lapan jam setiap malam juga membantu tubuh membesar dengan sihat.`,
    questions: [
      {
        id: 'q1',
        question: 'Mengapakah kita perlu menjaga kesihatan diri dengan baik?',
        sampleAnswer: 'Untuk memastikan badan sentiasa cergas dan minda cerdas.'
      },
      {
        id: 'q2',
        question: 'Sebutkan contoh makanan berkhasiat untuk sarapan pagi.',
        sampleAnswer: 'Telur rebus, roti bijirin, dan susu segar.'
      },
      {
        id: 'q3',
        question: 'Bilakah kita perlu membasuh tangan menggunakan sabun?',
        sampleAnswer: 'Sebelum makan dan selepas keluar dari tandas.'
      },
      {
        id: 'q4',
        question: 'Berapa kalikah kita disarankan bersenam dalam seminggu?',
        sampleAnswer: 'Sekurang-kurangnya tiga kali seminggu.'
      },
      {
        id: 'q5',
        question: 'Berapa lamakah masa tidur yang mencukupi untuk kanak-kanak setiap malam?',
        sampleAnswer: 'Selama lapan jam setiap malam.'
      }
    ]
  }
];

// 3. Curated Multiple Choice Questions for Bahasa Melayu
export const BM_PILIH_POOL: BMChoiceQuestion[] = [
  {
    id: 'bm_mcq_1',
    category: 'Penjodoh Bilangan',
    question: 'Ibu membeli dua ________ payung berwarna merah di kedai itu.',
    options: [
      { label: 'A', text: 'kaki' },
      { label: 'B', text: 'batang' },
      { label: 'C', text: 'buah' },
      { label: 'D', text: 'helai' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_2',
    category: 'Kata Kerja',
    question: 'Pak Mat sedang ________ rumput yang panjang di tepi pagar rumahnya.',
    options: [
      { label: 'A', text: 'menebas' },
      { label: 'B', text: 'menjahit' },
      { label: 'C', text: 'menganyam' },
      { label: 'D', text: 'merebus' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_3',
    category: 'Kata Sendi Nama',
    question: 'Surat kiriman itu dihantar ________ datuk di kampung.',
    options: [
      { label: 'A', text: 'kepada' },
      { label: 'B', text: 'daripada' },
      { label: 'C', text: 'pada' },
      { label: 'D', text: 'dari' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_4',
    category: 'Kata Hubung',
    question: 'Adam tidak hadir ke sekolah ________ dia demam panas.',
    options: [
      { label: 'A', text: 'kerana' },
      { label: 'B', text: 'sambil' },
      { label: 'C', text: 'tetapi' },
      { label: 'D', text: 'lalu' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_5',
    category: 'Penjodoh Bilangan',
    question: 'Kakak memotong beberapa ________ kek coklat untuk dihidangkan kepada tetamu.',
    options: [
      { label: 'A', text: 'potong' },
      { label: 'B', text: 'utas' },
      { label: 'C', text: 'bilah' },
      { label: 'D', text: 'kuntum' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_6',
    category: 'Kata Adjektif',
    question: 'Pisau yang baru diasah oleh ayah itu sangat ________.',
    options: [
      { label: 'A', text: 'tajam' },
      { label: 'B', text: 'tumpul' },
      { label: 'C', text: 'lembik' },
      { label: 'D', text: 'manis' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_7',
    category: 'Kata Ganti Nama Diri',
    question: '“________ akan menyertai pertandingan melukis esok,” kata Danial dan Amir.',
    options: [
      { label: 'A', text: 'Kami' },
      { label: 'B', text: 'Beliau' },
      { label: 'C', text: 'Baginda' },
      { label: 'D', text: 'Dia' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_8',
    category: 'Kata Berimbuhan',
    question: 'Semua murid diminta ________ sampah ke dalam tong sampah.',
    options: [
      { label: 'A', text: 'membuang' },
      { label: 'B', text: 'terbuang' },
      { label: 'C', text: 'buangan' },
      { label: 'D', text: 'dibuang' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_9',
    category: 'Kata Ganda',
    question: 'Bunga-bunga di taman sains itu berkembang ________ pada waktu pagi.',
    options: [
      { label: 'A', text: 'cantik-cantik' },
      { label: 'B', text: 'laju-laju' },
      { label: 'C', text: 'tinggi-tinggi' },
      { label: 'D', text: 'pedas-pedas' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_10',
    category: 'Penjodoh Bilangan',
    question: 'Pak Kassim menggunakan se________ jala untuk menangkap ikan di sungai.',
    options: [
      { label: 'A', text: 'rawan' },
      { label: 'B', text: 'batang' },
      { label: 'C', text: 'pucuk' },
      { label: 'D', text: 'laras' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_11',
    category: 'Kata Sendi Nama',
    question: 'Kereta api itu bertolak ________ stesen Kuala Lumpur pada pukul lapan pagi.',
    options: [
      { label: 'A', text: 'dari' },
      { label: 'B', text: 'daripada' },
      { label: 'C', text: 'pada' },
      { label: 'D', text: 'ke' }
    ],
    answer: 'A'
  },
  {
    id: 'bm_mcq_12',
    category: 'Kata Kerja',
    question: 'Puan Halimah sedang ________ kuih lapis yang ditempah oleh jirannya.',
    options: [
      { label: 'A', text: 'mengukus' },
      { label: 'B', text: 'menebang' },
      { label: 'C', text: 'mencangkul' },
      { label: 'D', text: 'mengecat' }
    ],
    answer: 'A'
  }
];

// 4. Curated Sentence Collections for Salin Ayat
export const BM_SALIN_THEMES: BMSentenceSet[] = [
  {
    id: 'salin_sekolah',
    theme: 'Sekolah & Pembelajaran',
    sentences: [
      'Murid-murid memberi salam kepada guru dengan sopan.',
      'Aiman rajin membaca buku cerita di perpustakaan.',
      'Kami menjaga kebersihan bilik darjah setiap hari.',
      'Cikgu mengajar kami mengeja perkataan dengan betul.',
      'Siti menyusun buku teks di atas meja dengan kemas.'
    ]
  },
  {
    id: 'salin_keluarga',
    theme: 'Keluarga Bahagia',
    sentences: [
      'Saya sangat sayang akan ibu dan ayah saya.',
      'Kami sekeluarga makan malam bersama-sama di meja.',
      'Kakak menolong ibu melipat pakaian yang bersih.',
      'Ayah membawa kami bersiar-siar di taman bunga.',
      'Adik tidur awal pada setiap malam agar sihat.'
    ]
  },
  {
    id: 'salin_kesihatan',
    theme: 'Kesihatan & Kebersihan',
    sentences: [
      'Kita mestilah membasuh tangan sebelum menikmati makanan.',
      'Gigi hendaklah digosok dua kali sehari supaya bersih.',
      'Makanan seimbang menjadikan badan kita cergas dan bertenaga.',
      'Minum air kosong secukupnya penting untuk kesihatan tubuh.',
      'Bersenam pada waktu petang mengeluarkan peluh yang sihat.'
    ]
  },
  {
    id: 'salin_alam',
    theme: 'Alam Sekitar & Haiwan',
    sentences: [
      'Pokok bunga raya ialah bunga kebangsaan Malaysia.',
      'Kucing comel itu suka makan ikan goreng yang segar.',
      'Burung berkicau riang di atas dahan pokok yang rendang.',
      'Kita dilarang membuang sampah ke dalam sungai.',
      'Taman sains sekolah kami sangat indah dan menghijau.'
    ]
  }
];
