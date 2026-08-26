import { LabelAnchor, LabellingTarget, MatchingTopic } from '../types';

export interface ScienceReadingPassage {
  id: string;
  topic: string;
  title: string;
  passage: string;
  questions: {
    id: string;
    question: string;
    sampleAnswer: string;
  }[];
}

export interface ScienceChoiceQuestion {
  id: string;
  topic: string;
  question: string;
  options: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  answer: string;
}

export interface ScienceLabellingData {
  target: LabellingTarget;
  title: string;
  subtitle: string;
  instructions: string;
  wordBank: string[];
  svgViewBox: string;
  labels: LabelAnchor[];
}

export interface ScienceMatchingData {
  topic: MatchingTopic;
  title: string;
  subtitle: string;
  instructions: string;
  leftTitle: string;
  rightTitle: string;
  leftItems: { id: string; text: string; subtext?: string }[];
  rightItems: { id: string; text: string; subtext?: string }[];
  pairs: { leftId: string; rightId: string }[];
}

// 1. Science Reading Passages (100% Scientifically Accurate & Curriculum-aligned)
export const SCIENCE_READING_PASSAGES: ScienceReadingPassage[] = [
  {
    id: 'sains_petikan_1',
    topic: 'Tumbuhan',
    title: 'Proses Fotosintesis Tumbuhan Hijau',
    passage: `Tumbuhan hijau merupakan hidupan yang unik kerana mampu menghasilkan makanannya sendiri. Proses pembuatan makanan ini dinamakan sebagai fotosintesis. Untuk menjalankan proses fotosintesis, tumbuhan memerlukan empat keperluan utama iaitu cahaya matahari, klorofil, gas karbon dioksida, dan air.\n\nKlorofil ialah bahan berwarna hijau yang terdapat pada daun tumbuhan. Klorofil berfungsi untuk menyerap tenaga daripada cahaya matahari. Gas karbon dioksida pula diserap daripada udara melalui liang seni pada daun yang dikenali sebagai stoma. Pada masa yang sama, akar tumbuhan menyerap air dan nutrien dari dalam tanah.\n\nHasil daripada proses fotosintesis ialah glukosa yang disimpan dalam bentuk kanji serta gas oksigen yang dibebaskan ke udara untuk pernafasan manusia dan haiwan.`,
    questions: [
      {
        id: 'q1',
        question: 'Apakah nama proses yang membolehkan tumbuhan menghasilkan makanannya sendiri?',
        sampleAnswer: 'Proses fotosintesis.'
      },
      {
        id: 'q2',
        question: 'Senaraikan empat keperluan utama bagi proses fotosintesis.',
        sampleAnswer: 'Cahaya matahari, klorofil, gas karbon dioksida, dan air.'
      },
      {
        id: 'q3',
        question: 'Apakah fungsi klorofil yang terdapat pada daun tumbuhan?',
        sampleAnswer: 'Klorofil berfungsi untuk menyerap tenaga daripada cahaya matahari.'
      },
      {
        id: 'q4',
        question: 'Bagaimanakah tumbuhan menyerap gas karbon dioksida daripada udara?',
        sampleAnswer: 'Melalui liang seni pada daun yang dikenali sebagai stoma.'
      },
      {
        id: 'q5',
        question: 'Apakah dua hasil utama daripada proses fotosintesis?',
        sampleAnswer: 'Glukosa (disimpan sebagai kanji) dan gas oksigen.'
      }
    ]
  },
  {
    id: 'sains_petikan_2',
    topic: 'Fizik & Magnet',
    title: 'Sifat dan Tindak Balas Magnet',
    passage: `Magnet ialah sejenis objek yang mempunyai medan magnet dan mampu menarik bahan magnet seperti besi, keluli, kobalt, dan nikel. Objek yang tidak dapat ditarik oleh magnet dinamakan bahan bukan magnet, contohnya kayu, plastik, kaca, dan getah.\n\nSetiap magnet mempunyai dua kutub iaitu Kutub Utara (U) dan Kutub Selatan (S). Kekuatan tarikan magnet adalah paling kuat pada bahagian kedua-dua kutubnya. Apabila dua kutub yang sama jenis didekatkan (misalnya Utara dengan Utara), kedua-dua magnet akan menolak antara satu sama lain.\n\nSebaliknya, apabila dua kutub yang berlainan jenis didekatkan (misalnya Utara dengan Selatan), kedua-dua magnet akan saling menarik. Daya tarikan atau tolakan ini dinamakan sebagai daya magnet.`,
    questions: [
      {
        id: 'q1',
        question: 'Apakah yang dimaksudkan dengan bahan magnet?',
        sampleAnswer: 'Bahan yang dapat ditarik oleh magnet seperti besi dan keluli.'
      },
      {
        id: 'q2',
        question: 'Berikan dua contoh bahan bukan magnet yang dinyatakan dalam petikan.',
        sampleAnswer: 'Kayu, plastik, kaca, atau getah.'
      },
      {
        id: 'q3',
        question: 'Nyatakan dua kutub yang terdapat pada setiap magnet.',
        sampleAnswer: 'Kutub Utara (U) dan Kutub Selatan (S).'
      },
      {
        id: 'q4',
        question: 'Apakah yang akan berlaku jika dua kutub magnet yang sama jenis didekatkan?',
        sampleAnswer: 'Kedua-dua magnet akan menolak antara satu sama lain.'
      },
      {
        id: 'q5',
        question: 'Pada bahagian manakah daya tarikan magnet paling kuat?',
        sampleAnswer: 'Pada bahagian kedua-dua kutubnya.'
      }
    ]
  },
  {
    id: 'sains_petikan_3',
    topic: 'Haiwan',
    title: 'Kitaran Hidup Katak',
    passage: `Katak merupakan haiwan amfibia yang boleh hidup di darat dan di dalam air. Katak membiak secara bertelur dan mengalami proses metamorfosis lengkap dalam kitaran hidupnya.\n\nKitaran hidup katak bermula apabila katak betina bertelur di dalam air yang dilindungi oleh lendir jernih. Telur tersebut akan menetas menjadi berudu. Berudu bernafas menggunakan insang dan mempunyai ekor panjang untuk berenang seperti anak ikan.\n\nLama-kelamaan, berudu membesar dan mula menumbuhkan kaki belakang diikuti kaki hadapan. Ekor berudu beransur-ansur mengecil dan paru-paru mula terbentuk. Akhirnya, ia berubah menjadi katak dewasa yang bernafas menggunakan peparu dan kulit lembap di darat.`,
    questions: [
      {
        id: 'q1',
        question: 'Apakah jenis kumpulan haiwan bagi katak mengikut habitatnya?',
        sampleAnswer: 'Haiwan amfibia.'
      },
      {
        id: 'q2',
        question: 'Apakah yang menetas daripada telur katak di dalam air?',
        sampleAnswer: 'Berudu.'
      },
      {
        id: 'q3',
        question: 'Apakah organ pernafasan yang digunakan oleh berudu semasa berada di dalam air?',
        sampleAnswer: 'Insang.'
      },
      {
        id: 'q4',
        question: 'Kaki manakah yang tumbuh terlebih dahulu pada badan berudu?',
        sampleAnswer: 'Kaki belakang.'
      },
      {
        id: 'q5',
        question: 'Bagaimanakah katak dewasa bernafas apabila berada di darat?',
        sampleAnswer: 'Menggunakan peparu dan kulit lembap.'
      }
    ]
  }
];

// 2. Science MCQs
export const SCIENCE_PILIH_POOL: ScienceChoiceQuestion[] = [
  {
    id: 'sains_mcq_1',
    topic: 'Haiwan',
    question: 'Antara haiwan berikut, yang manakah tergolong dalam kategori haiwan herbivor?',
    options: [
      { label: 'A', text: 'Lembu' },
      { label: 'B', text: 'Harimau' },
      { label: 'C', text: 'Helang' },
      { label: 'D', text: 'Buaya' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_2',
    topic: 'Manusia & Deria',
    question: 'Organ deria yang digunakan untuk mengesan rangsangan bau ialah ________.',
    options: [
      { label: 'A', text: 'hidung' },
      { label: 'B', text: 'telinga' },
      { label: 'C', text: 'lidah' },
      { label: 'D', text: 'mata' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_3',
    topic: 'Bahan & Sifat',
    question: 'Bahan manakah yang bersifat menyerap air dengan baik?',
    options: [
      { label: 'A', text: 'Tuala kapas' },
      { label: 'B', text: 'Pemutar skru keluli' },
      { label: 'C', text: 'Botol plastik' },
      { label: 'D', text: 'Cermin kaca' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_4',
    topic: 'Tumbuhan',
    question: 'Bahagian tumbuhan yang berfungsi menyerap air dan nutrien dari dalam tanah ialah ________.',
    options: [
      { label: 'A', text: 'akar' },
      { label: 'B', text: 'daun' },
      { label: 'C', text: 'bunga' },
      { label: 'D', text: 'buah' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_5',
    topic: 'Tenaga',
    question: 'Sumber tenaga utama bagi seluruh hidupan di Bumi ialah ________.',
    options: [
      { label: 'A', text: 'Matahari' },
      { label: 'B', text: 'Bateri' },
      { label: 'C', text: 'Arang batu' },
      { label: 'D', text: 'Angin' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_6',
    topic: 'Haiwan & Pembiakan',
    question: 'Antara haiwan berikut, yang manakah membiak dengan cara melahirkan anak?',
    options: [
      { label: 'A', text: 'Kucing' },
      { label: 'B', text: 'Ayam' },
      { label: 'C', text: 'Katak' },
      { label: 'D', text: 'Ikan emas' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_7',
    topic: 'Keadaan Jirim',
    question: 'Air bertukar menjadi ais melalui proses ________.',
    options: [
      { label: 'A', text: 'pembekuan' },
      { label: 'B', text: 'peleburan' },
      { label: 'C', text: 'penyejatan' },
      { label: 'D', text: 'kondensasi' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_8',
    topic: 'Magnet',
    question: 'Apakah yang berlaku apabila dua kutub magnet yang berlainan jenis didekatkan?',
    options: [
      { label: 'A', text: 'Menarik' },
      { label: 'B', text: 'Menolak' },
      { label: 'C', text: 'Pecah' },
      { label: 'D', text: 'Tiada tindak balas' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_9',
    topic: 'Bumi & Sains Angkasa',
    question: 'Planet yang paling hampir dengan Matahari dalam Sistem Suria ialah ________.',
    options: [
      { label: 'A', text: 'Utarid' },
      { label: 'B', text: 'Zuhrah' },
      { label: 'C', text: 'Bumi' },
      { label: 'D', text: 'Marikh' }
    ],
    answer: 'A'
  },
  {
    id: 'sains_mcq_10',
    topic: 'Tumbuhan',
    question: 'Tumbuhan manakah yang membiak melalui spora?',
    options: [
      { label: 'A', text: 'Paku pakis' },
      { label: 'B', text: 'Pokok pisang' },
      { label: 'C', text: 'Pokok bunga raya' },
      { label: 'D', text: 'Pokok kelapa' }
    ],
    answer: 'A'
  }
];

// 3. Labelling Dataset with exact coordinates and precise callout lines
export const SCIENCE_LABELLING_CONFIGS: Record<LabellingTarget, ScienceLabellingData> = {
  kucing: {
    target: 'kucing',
    title: 'SAINS • BAHAGIAN TUBUH HAIWAN',
    subtitle: 'LABELKAN BAHAGIAN TUBUH KUCING',
    instructions: 'Pilih perkataan daripada kotak pilihan dan tuliskan pada ruang yang berlabel dengan betul.',
    wordBank: ['Telinga', 'Mata', 'Hidung', 'Misai', 'Ekor', 'Kaki / Cakar', 'Bulu'],
    svgViewBox: '0 0 500 380',
    labels: [
      { id: 'l1', name: 'Telinga', targetX: 200, targetY: 90, boxX: 60, boxY: 50, side: 'left' },
      { id: 'l2', name: 'Mata', targetX: 180, targetY: 135, boxX: 50, boxY: 120, side: 'left' },
      { id: 'l3', name: 'Misai', targetX: 155, targetY: 175, boxX: 50, boxY: 190, side: 'left' },
      { id: 'l4', name: 'Hidung', targetX: 165, targetY: 155, boxX: 50, boxY: 260, side: 'left' },
      { id: 'l5', name: 'Bulu', targetX: 280, targetY: 160, boxX: 380, boxY: 70, side: 'right' },
      { id: 'l6', name: 'Ekor', targetX: 360, targetY: 150, boxX: 380, boxY: 160, side: 'right' },
      { id: 'l7', name: 'Kaki / Cakar', targetX: 250, targetY: 300, boxX: 380, boxY: 280, side: 'right' }
    ]
  },
  ayam: {
    target: 'ayam',
    title: 'SAINS • BAHAGIAN TUBUH HAIWAN',
    subtitle: 'LABELKAN BAHAGIAN TUBUH AYAM',
    instructions: 'Isikan tempat kosong dengan label bahagian tubuh ayam yang betul.',
    wordBank: ['Balung', 'Paruh', 'Mata', 'Kepak', 'Ekor', 'Kaki / Taji'],
    svgViewBox: '0 0 500 380',
    labels: [
      { id: 'l1', name: 'Balung', targetX: 215, targetY: 75, boxX: 60, boxY: 60, side: 'left' },
      { id: 'l2', name: 'Mata', targetX: 200, targetY: 110, boxX: 50, boxY: 130, side: 'left' },
      { id: 'l3', name: 'Paruh', targetX: 160, targetY: 125, boxX: 50, boxY: 210, side: 'left' },
      { id: 'l4', name: 'Kepak', targetX: 270, targetY: 190, boxX: 380, boxY: 80, side: 'right' },
      { id: 'l5', name: 'Ekor', targetX: 365, targetY: 140, boxX: 380, boxY: 170, side: 'right' },
      { id: 'l6', name: 'Kaki / Taji', targetX: 245, targetY: 310, boxX: 380, boxY: 280, side: 'right' }
    ]
  },
  ikan: {
    target: 'ikan',
    title: 'SAINS • BAHAGIAN TUBUH HAIWAN',
    subtitle: 'LABELKAN BAHAGIAN TUBUH IKAN',
    instructions: 'Labelkan bahagian-bahagian tubuh ikan di bawah berpandukan pilihan jawapan.',
    wordBank: ['Mulut', 'Mata', 'Insang', 'Sirip Atas', 'Sisik', 'Ekor', 'Sirip Bawah'],
    svgViewBox: '0 0 500 380',
    labels: [
      { id: 'l1', name: 'Mata', targetX: 155, targetY: 165, boxX: 50, boxY: 70, side: 'left' },
      { id: 'l2', name: 'Mulut', targetX: 115, targetY: 190, boxX: 50, boxY: 160, side: 'left' },
      { id: 'l3', name: 'Insang', targetX: 190, targetY: 190, boxX: 50, boxY: 260, side: 'left' },
      { id: 'l4', name: 'Sirip Atas', targetX: 270, targetY: 100, boxX: 380, boxY: 60, side: 'right' },
      { id: 'l5', name: 'Sisik', targetX: 280, targetY: 190, boxX: 380, boxY: 140, side: 'right' },
      { id: 'l6', name: 'Ekor', targetX: 410, targetY: 190, boxX: 380, boxY: 220, side: 'right' },
      { id: 'l7', name: 'Sirip Bawah', targetX: 250, targetY: 275, boxX: 380, boxY: 300, side: 'right' }
    ]
  },
  tumbuhan: {
    target: 'tumbuhan',
    title: 'SAINS • BAHAGIAN TUMBUHAN',
    subtitle: 'LABELKAN BAHAGIAN UTAMA TUMBUHAN',
    instructions: 'Tuliskan nama bahagian tumbuhan pada ruang kotak yang disediakan.',
    wordBank: ['Bunga', 'Daun', 'Buah', 'Batang', 'Akar'],
    svgViewBox: '0 0 500 380',
    labels: [
      { id: 'l1', name: 'Bunga', targetX: 250, targetY: 65, boxX: 60, boxY: 50, side: 'left' },
      { id: 'l2', name: 'Daun', targetX: 200, targetY: 145, boxX: 60, boxY: 140, side: 'left' },
      { id: 'l3', name: 'Buah', targetX: 290, targetY: 135, boxX: 380, boxY: 90, side: 'right' },
      { id: 'l4', name: 'Batang', targetX: 250, targetY: 215, boxX: 380, boxY: 190, side: 'right' },
      { id: 'l5', name: 'Akar', targetX: 250, targetY: 320, boxX: 60, boxY: 290, side: 'left' }
    ]
  },
  manusia: {
    target: 'manusia',
    title: 'SAINS • ANGGOTA BADAN MANUSIA',
    subtitle: 'LABELKAN BAHAGIAN ANGGOTA BADAN',
    instructions: 'Lengkapkan label anggota badan manusia menggunakan perkataan yang betul.',
    wordBank: ['Kepala / Rambut', 'Mata', 'Telinga', 'Hidung', 'Mulut', 'Tangan', 'Kaki / Lutut'],
    svgViewBox: '0 0 500 380',
    labels: [
      { id: 'l1', name: 'Kepala / Rambut', targetX: 250, targetY: 45, boxX: 60, boxY: 40, side: 'left' },
      { id: 'l2', name: 'Mata', targetX: 235, targetY: 65, boxX: 60, boxY: 110, side: 'left' },
      { id: 'l3', name: 'Hidung', targetX: 250, targetY: 78, boxX: 60, boxY: 180, side: 'left' },
      { id: 'l4', name: 'Mulut', targetX: 250, targetY: 90, boxX: 60, boxY: 260, side: 'left' },
      { id: 'l5', name: 'Telinga', targetX: 275, targetY: 75, boxX: 380, boxY: 70, side: 'right' },
      { id: 'l6', name: 'Tangan', targetX: 310, targetY: 170, boxX: 380, boxY: 165, side: 'right' },
      { id: 'l7', name: 'Kaki / Lutut', targetX: 265, targetY: 290, boxX: 380, boxY: 275, side: 'right' }
    ]
  }
};

// 4. Matching Dataset
export const SCIENCE_MATCHING_CONFIGS: Record<MatchingTopic, ScienceMatchingData> = {
  habitat: {
    topic: 'habitat',
    title: 'SAINS • HAIWAN DAN TEMPAT HIDUP',
    subtitle: 'PADANKAN HAIWAN DENGAN HABITATNYA',
    instructions: 'Padankan setiap haiwan dengan tempat hidup / habitat yang betul.',
    leftTitle: 'Haiwan',
    rightTitle: 'Habitat / Tempat Hidup',
    leftItems: [
      { id: 'lh1', text: 'Ikan Lumba-lumba' },
      { id: 'lh2', text: 'Monyet' },
      { id: 'lh3', text: 'Unta' },
      { id: 'lh4', text: 'Beruang Kutub' },
      { id: 'lh5', text: 'Cacing Tanah' }
    ],
    rightItems: [
      { id: 'rh1', text: 'Lautan dalam' },
      { id: 'rh2', text: 'Hutan hujan tropika / Pokok' },
      { id: 'rh3', text: 'Gurun yang panas dan kering' },
      { id: 'rh4', text: 'Kawasan salji dan ais Artik' },
      { id: 'rh5', text: 'Di dalam tanah yang lembap' }
    ],
    pairs: [
      { leftId: 'lh1', rightId: 'rh1' },
      { leftId: 'lh2', rightId: 'rh2' },
      { leftId: 'lh3', rightId: 'rh3' },
      { leftId: 'lh4', rightId: 'rh4' },
      { leftId: 'lh5', rightId: 'rh5' }
    ]
  },
  pemakanan: {
    topic: 'pemakanan',
    title: 'SAINS • TABIAT PEMAKANAN HAIWAN',
    subtitle: 'PADANKAN HAIWAN DENGAN TABIAT MAKAN',
    instructions: 'Padankan haiwan berikut dengan tabiat pemakanannya yang tepat.',
    leftTitle: 'Haiwan',
    rightTitle: 'Kumpulan & Tabiat Pemakanan',
    leftItems: [
      { id: 'lp1', text: 'Lembu & Kambing' },
      { id: 'lp2', text: 'Harimau & Singa' },
      { id: 'lp3', text: 'Ayam & Burung Gagak' },
      { id: 'lp4', text: 'Katak & Cicak' },
      { id: 'lp5', text: 'Beruang Panda' }
    ],
    rightItems: [
      { id: 'rp1', text: 'Herbivor (Makan rumput & jerami)' },
      { id: 'rp2', text: 'Karnivor (Memburu mangsa & makan daging)' },
      { id: 'rp3', text: 'Omnivor (Makan bijirin dan ulat / serangga)' },
      { id: 'rp4', text: 'Insektivor (Hanya makan serangga kecil)' },
      { id: 'rp5', text: 'Herbivor Khas (Hanya makan pucuk buluh)' }
    ],
    pairs: [
      { leftId: 'lp1', rightId: 'rp1' },
      { leftId: 'lp2', rightId: 'rp2' },
      { leftId: 'lp3', rightId: 'rp3' },
      { leftId: 'lp4', rightId: 'rp4' },
      { leftId: 'lp5', rightId: 'rp5' }
    ]
  },
  deria: {
    topic: 'deria',
    title: 'SAINS • ORGAN DERIA MANUSIA',
    subtitle: 'PADANKAN ORGAN DERIA DENGAN FUNGSINYA',
    instructions: 'Padankan setiap organ deria dengan deria / rangsangan yang dikesan.',
    leftTitle: 'Organ Deria',
    rightTitle: 'Fungsi / Rangsangan',
    leftItems: [
      { id: 'ld1', text: 'Mata' },
      { id: 'ld2', text: 'Telinga' },
      { id: 'ld3', text: 'Hidung' },
      { id: 'ld4', text: 'Lidah' },
      { id: 'ld5', text: 'Kulit' }
    ],
    rightItems: [
      { id: 'rd1', text: 'Deria Penglihatan (Melihat bentuk dan warna)' },
      { id: 'rd2', text: 'Deria Pendengaran (Mendengar bunyi)' },
      { id: 'rd3', text: 'Deria Bau (Mengesan bau wangi atau busuk)' },
      { id: 'rd4', text: 'Deria Rasa (Merasai manis, masin, masam, pahit)' },
      { id: 'rd5', text: 'Deria Sentuhan (Mengesan panas, sejuk, sakit, licin)' }
    ],
    pairs: [
      { leftId: 'ld1', rightId: 'rd1' },
      { leftId: 'ld2', rightId: 'rd2' },
      { leftId: 'ld3', rightId: 'rd3' },
      { leftId: 'ld4', rightId: 'rd4' },
      { leftId: 'ld5', rightId: 'rd5' }
    ]
  },
  fungsi_tumbuhan: {
    topic: 'fungsi_tumbuhan',
    title: 'SAINS • BAHAGIAN TUMBUHAN',
    subtitle: 'PADANKAN BAHAGIAN DENGAN FUNGSINYA',
    instructions: 'Padankan bahagian tumbuhan dengan fungsi utamanya.',
    leftTitle: 'Bahagian Tumbuhan',
    rightTitle: 'Fungsi Utama',
    leftItems: [
      { id: 'lt1', text: 'Akar' },
      { id: 'lt2', text: 'Batang' },
      { id: 'lt3', text: 'Daun' },
      { id: 'lt4', text: 'Bunga' },
      { id: 'lt5', text: 'Buah & Biji Benih' }
    ],
    rightItems: [
      { id: 'rt1', text: 'Menyerap air & nutrien serta menetapkan pokok' },
      { id: 'rt2', text: 'Mengangkut air dan makanan ke seluruh pokok' },
      { id: 'rt3', text: 'Menjalankan fotosintesis untuk membuat makanan' },
      { id: 'rt4', text: 'Organ pembiakan untuk menghasilkan buah' },
      { id: 'rt5', text: 'Melindungi biji benih untuk membiak anak pokok' }
    ],
    pairs: [
      { leftId: 'lt1', rightId: 'rt1' },
      { leftId: 'lt2', rightId: 'rt2' },
      { leftId: 'lt3', rightId: 'rt3' },
      { leftId: 'lt4', rightId: 'rt4' },
      { leftId: 'lt5', rightId: 'rt5' }
    ]
  },
  kegunaan: {
    topic: 'kegunaan',
    title: 'SAINS • SIFAT BAHAN DAN KEGUNAAN',
    subtitle: 'PADANKAN BAHAN DENGAN KEGUNAANNYA',
    instructions: 'Padankan jenis bahan dengan objek atau kegunaannya yang sesuai.',
    leftTitle: 'Jenis Bahan',
    rightTitle: 'Objek / Kegunaan Sesuai',
    leftItems: [
      { id: 'lk1', text: 'Kain Kapas' },
      { id: 'lk2', text: 'Getah' },
      { id: 'lk3', text: 'Logam / Besi' },
      { id: 'lk4', text: 'Kaca Lut Sinar' },
      { id: 'lk5', text: 'Plastik Kalis Air' }
    ],
    rightItems: [
      { id: 'rk1', text: 'Tuala mandi (Menyerap air dengan baik)' },
      { id: 'rk2', text: 'Tayar kereta & gelang getah (Kenyal dan elastik)' },
      { id: 'rk3', text: 'Kuali & jambatan (Kuat dan tahan haba)' },
      { id: 'rk4', text: 'Cermin mata & tingkap (Membenarkan cahaya lalu)' },
      { id: 'rk5', text: 'Baju hujan & payung (Kalis air dan ringan)' }
    ],
    pairs: [
      { leftId: 'lk1', rightId: 'rk1' },
      { leftId: 'lk2', rightId: 'rk2' },
      { leftId: 'lk3', rightId: 'rk3' },
      { leftId: 'lk4', rightId: 'rk4' },
      { leftId: 'lk5', rightId: 'rk5' }
    ]
  }
};
