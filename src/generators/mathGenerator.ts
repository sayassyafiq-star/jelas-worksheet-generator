import { MathConfig, MathEquationItem, MathBentukLazimItem, MathPolaItem, WorksheetData, AppSettings } from '../types';
import { generateWorksheetId, getCurrentDateFormatted, getCurrentTimeFormatted } from './idGenerator';

function getRangeForLevel(level: string): number {
  switch (level) {
    case 'w10': return 10;
    case 'w20': return 20;
    case 'w30': return 30;
    case 'w40': return 40;
    case 'w50': return 50;
    case 'w60': return 60;
    case 'w70': return 70;
    case 'w80': return 80;
    case 'w90': return 90;
    case 'w100': return 100;
    default: {
      const match = level.match(/^w(\d+)$/);
      if (match) return parseInt(match[1], 10);
      return 100;
    }
  }
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Generate unique equations
export function generateMathAyat(config: MathConfig, settings?: AppSettings): WorksheetData {
  const { operation, level } = config;
  const count = settings?.spacing === 'spacious' ? 10 : 12;
  const items: MathEquationItem[] = [];
  const seen = new Set<string>();

  const maxVal = getRangeForLevel(level);

  let attempts = 0;
  while (items.length < count && attempts < 200) {
    attempts++;
    let num1 = 0;
    let num2 = 0;
    let op: '+' | '-' | '×' | '÷' = '+';
    let answer = 0;

    if (operation === 'tambah') {
      op = '+';
      num1 = getRandomInt(1, maxVal);
      num2 = getRandomInt(1, maxVal);
      answer = num1 + num2;
    } else if (operation === 'tolak') {
      op = '-';
      const a = getRandomInt(1, maxVal);
      const b = getRandomInt(1, maxVal);
      num1 = Math.max(a, b);
      num2 = Math.min(a, b);
      answer = num1 - num2;
    } else if (operation === 'darab') {
      op = '×';
      if (level === 'n_x_n') {
        num1 = getRandomInt(2, 9);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nn_x_n') {
        num1 = getRandomInt(11, 99);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nnn_x_n') {
        num1 = getRandomInt(101, 999);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nn_x_nn') {
        num1 = getRandomInt(11, 99);
        num2 = getRandomInt(11, 99);
      } else {
        num1 = getRandomInt(2, 9);
        num2 = getRandomInt(2, 9);
      }
      answer = num1 * num2;
    } else if (operation === 'bahagi') {
      op = '÷';
      if (level === 'n_div_n') {
        const divisor = getRandomInt(2, 4);
        const quotient = getRandomInt(1, Math.floor(9 / divisor));
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else if (level === 'nn_div_n') {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(10 / divisor);
        const maxQuotient = Math.floor(99 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else if (level === 'nnn_div_n') {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(100 / divisor);
        const maxQuotient = Math.floor(999 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(10 / divisor);
        const maxQuotient = Math.floor(99 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      }
    }

    const key = `${num1}${op}${num2}`;
    if (!seen.has(key)) {
      seen.add(key);
      items.push({
        id: `q_${items.length + 1}`,
        num1,
        num2,
        op,
        answer,
      });
    }
  }

  const opLabel = operation.toUpperCase();
  const levelLabel = level.startsWith('w') ? `Within ${level.replace('w', '')}` : level.replace(/_/g, ' ');

  return {
    id: generateWorksheetId(),
    subject: 'matematik',
    exerciseType: 'math_ayat',
    title: 'MATEMATIK',
    subtitle: `AYAT MATEMATIK • OPERASI ${opLabel}`,
    instructions: 'Selesaikan ayat matematik di bawah dengan jawapan yang betul.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Operasi ${operation.charAt(0).toUpperCase() + operation.slice(1)} (${levelLabel})`,
    content: { items },
  };
}

export const generateMathEquations = generateMathAyat;

// Generate Bentuk Lazim
export function generateMathBentukLazim(config: MathConfig, settings?: AppSettings): WorksheetData {
  const operation = config.operation || 'tambah';
  const level = config.level || 'w100';
  const count = settings?.spacing === 'spacious' ? 6 : 8;
  const items: MathBentukLazimItem[] = [];
  const maxVal = getRangeForLevel(level);

  let attempts = 0;
  while (items.length < count && attempts < 200) {
    attempts++;
    let num1 = 0;
    let num2 = 0;
    let op: '+' | '-' | '×' | '÷' = '+';
    let answer = 0;

    if (operation === 'tambah') {
      op = '+';
      num1 = getRandomInt(maxVal <= 10 ? 1 : 10, maxVal);
      num2 = getRandomInt(1, maxVal);
      answer = num1 + num2;
    } else if (operation === 'tolak') {
      op = '-';
      const a = getRandomInt(maxVal <= 10 ? 1 : 10, maxVal);
      const b = getRandomInt(1, maxVal);
      num1 = Math.max(a, b);
      num2 = Math.min(a, b);
      if (num1 === num2 && maxVal > 1) {
        num1 = Math.min(num1 + 1, maxVal);
      }
      answer = num1 - num2;
    } else if (operation === 'darab') {
      op = '×';
      if (level === 'n_x_n') {
        num1 = getRandomInt(2, 9);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nn_x_n') {
        num1 = getRandomInt(12, 99);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nnn_x_n') {
        num1 = getRandomInt(100, 999);
        num2 = getRandomInt(2, 9);
      } else if (level === 'nn_x_nn') {
        num1 = getRandomInt(11, 99);
        num2 = getRandomInt(11, 99);
      } else {
        num1 = getRandomInt(11, 45);
        num2 = getRandomInt(2, 9);
      }
      answer = num1 * num2;
    } else if (operation === 'bahagi') {
      op = '÷';
      if (level === 'n_div_n') {
        const divisor = getRandomInt(2, 4);
        const quotient = getRandomInt(1, Math.floor(9 / divisor));
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else if (level === 'nn_div_n') {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(10 / divisor);
        const maxQuotient = Math.floor(99 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else if (level === 'nnn_div_n') {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(100 / divisor);
        const maxQuotient = Math.floor(999 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      } else {
        const divisor = getRandomInt(2, 9);
        const minQuotient = Math.ceil(10 / divisor);
        const maxQuotient = Math.floor(99 / divisor);
        const quotient = getRandomInt(minQuotient, maxQuotient);
        num1 = divisor * quotient;
        num2 = divisor;
        answer = quotient;
      }
    }

    const maxDigits = Math.max(String(num1).length, String(num2).length, String(answer).length);

    items.push({
      id: `bl_${items.length + 1}`,
      num1,
      num2,
      op,
      answer,
      maxDigits,
    });
  }

  const levelLabel = level.startsWith('w') ? `Within ${level.replace('w', '')}` : level.replace(/_/g, ' ');

  return {
    id: generateWorksheetId(),
    subject: 'matematik',
    exerciseType: 'math_lazim',
    title: 'MATEMATIK',
    subtitle: `BENTUK LAZIM • OPERASI ${operation.toUpperCase()}`,
    instructions: 'Susun dan selesaikan pengiraan dalam bentuk lazim dengan kemas.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Bentuk Lazim ${operation.charAt(0).toUpperCase() + operation.slice(1)} (${levelLabel})`,
    content: { items },
  };
}

// Generate Pola Nombor (Max 7 questions, Direction & 3 Difficulty Levels)
export function generateMathPolaNombor(config?: MathConfig, settings?: AppSettings): WorksheetData {
  const direction = config?.polaDirection || 'menaik';
  const difficulty = config?.polaDifficulty || 'tahap_1';
  
  // Maximum 7 questions per A4 sheet for comfortable spacing
  const count = settings?.spacing === 'spacious' ? 5 : 7;
  const items: MathPolaItem[] = [];

  // Step choices based on difficulty level
  let stepOptions: number[];
  let minStart: number;
  let maxStartOffset: number;

  if (difficulty === 'tahap_1') {
    // Tahap 1 — Langkah Kecil (1 - 5)
    stepOptions = [1, 2, 3, 4, 5];
    minStart = 1;
    maxStartOffset = 30;
  } else if (difficulty === 'tahap_2') {
    // Tahap 2 — Langkah Sederhana (5 - 10)
    stepOptions = [5, 6, 7, 8, 9, 10];
    minStart = 10;
    maxStartOffset = 100;
  } else {
    // Tahap 3 — Langkah Besar (10 - 50)
    stepOptions = [10, 15, 20, 25, 30, 40, 50];
    minStart = 20;
    maxStartOffset = 300;
  }

  const seqLength = 5; // 5 numbers in sequence
  const isAscending = direction === 'menaik';

  for (let i = 0; i < count; i++) {
    const step = stepOptions[Math.floor(Math.random() * stepOptions.length)];
    
    let start: number;
    if (isAscending) {
      start = getRandomInt(minStart, minStart + maxStartOffset);
    } else {
      // Ensure the smallest element (at the end) is strictly positive >= 1
      const requiredMin = (seqLength - 1) * step + 1;
      const base = Math.max(requiredMin, minStart + (seqLength - 1) * step);
      start = getRandomInt(base, base + maxStartOffset);
    }

    const fullSeq: number[] = [];
    for (let j = 0; j < seqLength; j++) {
      fullSeq.push(isAscending ? start + j * step : start - j * step);
    }

    // Varied blank patterns with at least 2 consecutive numbers always shown
    const blankPatterns = [
      [2, 4],
      [3, 4],
      [1, 4],
      [2, 3],
      [0, 3],
      [1, 3],
    ];
    const blankIndices = blankPatterns[i % blankPatterns.length];

    const sequence: (number | null)[] = fullSeq.map((val, idx) => 
      blankIndices.includes(idx) ? null : val
    );

    const answers = blankIndices.map(idx => fullSeq[idx]);
    const directionText = isAscending ? 'menaik' : 'menurun';
    const patternDesc = `Pola ${directionText} tertib ${step}-${step}`;

    items.push({
      id: `pola_${i + 1}`,
      sequence,
      patternDesc,
      answers,
    });
  }

  const tahapTitle = difficulty === 'tahap_1' 
    ? 'Tahap 1 (Langkah Kecil)' 
    : difficulty === 'tahap_2' 
    ? 'Tahap 2 (Langkah Sederhana)' 
    : 'Tahap 3 (Langkah Besar)';

  return {
    id: generateWorksheetId(),
    subject: 'matematik',
    exerciseType: 'math_pola',
    title: 'MATEMATIK',
    subtitle: `POLA NOMBOR • ${direction.toUpperCase()} (${tahapTitle.toUpperCase()})`,
    instructions: 'Kenal pasti pola nombor dan lengkapkan tempat kosong dengan nombor yang betul.',
    date: getCurrentDateFormatted(),
    time: getCurrentTimeFormatted(),
    configSummary: `Pola Nombor ${direction === 'menaik' ? 'Menaik' : 'Menurun'} (${tahapTitle})`,
    content: { items },
  };
}
