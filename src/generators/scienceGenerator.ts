import { ScienceConfig, ScienceBacaItem, SciencePilihItem, ScienceLabellingItem, SciencePadankanItem, WorksheetData, AppSettings, LabellingTarget, MatchingTopic } from '../types';
import { SCIENCE_READING_PASSAGES, SCIENCE_PILIH_POOL, SCIENCE_LABELLING_CONFIGS, SCIENCE_MATCHING_CONFIGS } from '../data/scienceCuratedData';
import { generateWorksheetId, getCurrentDateFormatted, getCurrentTimeFormatted } from './idGenerator';

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 1. Science Reading Comprehension
export function generateScienceBacaFaham(): WorksheetData {
  const randomPassage = SCIENCE_READING_PASSAGES[Math.floor(Math.random() * SCIENCE_READING_PASSAGES.length)];

  const content: ScienceBacaItem = {
    title: randomPassage.title,
    passage: randomPassage.passage,
    questions: randomPassage.questions.map(q => ({
      id: q.id,
      question: q.question,
      sampleAnswer: q.sampleAnswer,
    })),
  };

  return {
    id: generateWorksheetId(),
    subject: 'sains',
    exerciseType: 'sains_baca',
    title: 'SAINS',
    subtitle: 'BACA DAN FAHAM',
    instructions: 'Baca petikan sains di bawah dengan teliti, kemudian jawab semua soalan pemahaman.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Petikan: ${randomPassage.title}`,
    content,
  };
}

// 2. Science MCQs
export function generateSciencePilihJawapan(settings?: AppSettings): WorksheetData {
  const count = settings?.spacing === 'spacious' ? 6 : 8;
  const shuffled = shuffleArray(SCIENCE_PILIH_POOL);
  const selected = shuffled.slice(0, count);

  const items: SciencePilihItem[] = selected.map((q, idx) => {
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
      id: `sains_pilih_${idx + 1}`,
      question: q.question,
      options: newOptions,
      answer: newAnswerLabel,
    };
  });

  return {
    id: generateWorksheetId(),
    subject: 'sains',
    exerciseType: 'sains_pilih',
    title: 'SAINS',
    subtitle: 'PILIKAN JAWAPAN',
    instructions: 'Bulatkan jawapan yang betul dan tuliskan jawapan pada ruang yang disediakan.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: 'Pilihan Jawapan Sains',
    content: { items },
  };
}

// 3. Science Diagram Labelling
export function generateScienceLabelling(target?: LabellingTarget): WorksheetData {
  const targets: LabellingTarget[] = ['kucing', 'ayam', 'ikan', 'tumbuhan', 'manusia'];
  const chosenTarget = target && SCIENCE_LABELLING_CONFIGS[target] 
    ? target 
    : targets[Math.floor(Math.random() * targets.length)];

  const labData = SCIENCE_LABELLING_CONFIGS[chosenTarget];

  // Shuffle word bank for fun student challenge
  const shuffledWordBank = shuffleArray(labData.wordBank);

  const content: ScienceLabellingItem = {
    target: chosenTarget,
    title: labData.title,
    wordBank: shuffledWordBank,
    labels: labData.labels,
  };

  return {
    id: generateWorksheetId(),
    subject: 'sains',
    exerciseType: 'sains_label',
    title: 'SAINS',
    subtitle: labData.subtitle,
    instructions: labData.instructions,
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Labelkan: ${chosenTarget.charAt(0).toUpperCase() + chosenTarget.slice(1)}`,
    content,
  };
}

// 4. Science Matching (Padankan)
export function generateSciencePadankan(topic?: MatchingTopic): WorksheetData {
  const topics: MatchingTopic[] = ['habitat', 'pemakanan', 'deria', 'fungsi_tumbuhan', 'kegunaan'];
  const chosenTopic = topic && SCIENCE_MATCHING_CONFIGS[topic] 
    ? topic 
    : topics[Math.floor(Math.random() * topics.length)];

  const matchData = SCIENCE_MATCHING_CONFIGS[chosenTopic];

  // Keep left fixed, randomize right order so students draw connection lines
  const shuffledRight = shuffleArray(matchData.rightItems);

  const content: SciencePadankanItem = {
    title: matchData.title,
    leftItems: matchData.leftItems,
    rightItems: shuffledRight,
    pairs: matchData.pairs,
  };

  return {
    id: generateWorksheetId(),
    subject: 'sains',
    exerciseType: 'sains_padan',
    title: 'SAINS',
    subtitle: matchData.subtitle,
    instructions: matchData.instructions,
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Padankan: ${chosenTopic.replace(/_/g, ' ')}`,
    content,
  };
}
