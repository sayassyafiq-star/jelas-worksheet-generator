export type Subject = 'matematik' | 'bm' | 'sains';

export type ExerciseType =
  // Matematik
  | 'math_ayat'
  | 'math_lazim'
  | 'math_pola'
  // Bahasa Melayu
  | 'bm_susun'
  | 'bm_baca'
  | 'bm_pilih'
  | 'bm_salin'
  // Sains
  | 'sains_baca'
  | 'sains_pilih'
  | 'sains_label'
  | 'sains_padan';

export type MathOperation = 'tambah' | 'tolak' | 'darab' | 'bahagi';

export type MathLevel =
  | 'w10'
  | 'w20'
  | 'w30'
  | 'w40'
  | 'w50'
  | 'w60'
  | 'w70'
  | 'w80'
  | 'w90'
  | 'w100'
  // darab
  | 'n_x_n'
  | 'nn_x_n'
  | 'nnn_x_n'
  | 'nn_x_nn'
  // bahagi
  | 'n_div_n'
  | 'nn_div_n'
  | 'nnn_div_n';

export type PatternType = 'naik_2' | 'naik_5' | 'naik_10' | 'naik_100' | 'turun_2' | 'turun_5' | 'turun_10' | 'turun_100' | 'campur';

export type PolaDirection = 'menaik' | 'menurun';
export type PolaDifficulty = 'tahap_1' | 'tahap_2' | 'tahap_3';

export type LabellingTarget = 'kucing' | 'ayam' | 'ikan' | 'manusia' | 'tumbuhan';

export type MatchingTopic = 'habitat' | 'pemakanan' | 'deria' | 'fungsi_tumbuhan' | 'kegunaan';

export type FontFamilyOption = 'century' | 'montserrat' | 'questrial';
export type FontSizeOption = 'small' | 'medium' | 'large';
export type SpacingOption = 'compact' | 'comfortable' | 'spacious';
export type AnswerSpaceOption = 'standard' | 'large';

export interface AppSettings {
  font: FontFamilyOption;
  fontSize: FontSizeOption;
  spacing: SpacingOption;
  answerSpace: AnswerSpaceOption;
  showGenerationId: boolean;
}

export interface MathConfig {
  operation?: MathOperation;
  level?: MathLevel;
  patternType?: PatternType;
  polaDirection?: PolaDirection;
  polaDifficulty?: PolaDifficulty;
}

export interface BMConfig {
  salinOption?: 'manual' | 'auto';
  bacaOption?: 'manual' | 'auto';
  sentences?: string[];
  manualSentences?: string[];
  topic?: string;
  customPassage?: BMBacaItem;
}

export interface ScienceConfig {
  topic?: string;
  labellingTarget?: LabellingTarget;
  matchingTopic?: MatchingTopic;
}

export interface MathEquationItem {
  id: string;
  num1: number;
  num2: number;
  op: '+' | '-' | '×' | '÷';
  answer: number;
}

export interface MathBentukLazimItem {
  id: string;
  num1: number;
  num2: number;
  op: '+' | '-' | '×' | '÷';
  answer: number;
  maxDigits: number;
}

export interface MathPolaItem {
  id: string;
  sequence: (number | null)[];
  patternDesc: string;
  answers: number[];
}

export interface BMSusunItem {
  id: string;
  scrambledWords: string[];
  fullSentence: string;
}

export interface BMBacaItem {
  title: string;
  story: string;
  questions: {
    id: string;
    question: string;
    sampleAnswer?: string;
  }[];
}

export interface BMPilihItem {
  id: string;
  question: string;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  answer: string;
}

export interface BMSalinItem {
  id: string;
  sentence: string;
}

export interface ScienceBacaItem {
  title: string;
  passage: string;
  questions: {
    id: string;
    question: string;
    sampleAnswer?: string;
  }[];
}

export interface SciencePilihItem {
  id: string;
  question: string;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text: string;
  }[];
  answer: string;
}

export interface LabelAnchor {
  id: string;
  name: string;
  targetX: number; // point on the diagram
  targetY: number;
  boxX: number; // position of answer box
  boxY: number;
  side: 'left' | 'right' | 'top' | 'bottom';
}

export interface ScienceLabellingItem {
  target: LabellingTarget;
  title: string;
  wordBank: string[];
  labels: LabelAnchor[];
}

export interface SciencePadankanItem {
  title: string;
  leftItems: { id: string; text: string; subtext?: string }[];
  rightItems: { id: string; text: string; subtext?: string }[];
  pairs: { leftId: string; rightId: string }[];
}

export interface WorksheetData {
  id: string;
  subject: Subject;
  exerciseType: ExerciseType;
  title: string;
  subtitle: string;
  instructions: string;
  date: string;
  time: string;
  configSummary: string;
  content: any; // Type-specific payload
  settingsSnapshot?: AppSettings;
}
