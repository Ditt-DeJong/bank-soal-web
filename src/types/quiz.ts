export type CourseId =
  | 'agama'
  | 'akuntansi'
  | 'dti'
  | 'ekonomi'
  | 'english'
  | 'manajemen'
  | 'matpem'
  | 'pancasila'
  | 'sim';

export type QuestionTypeId =
  | 'mcq'
  | 'multi-select'
  | 'true-false'
  | 'matching'
  | 'fill-blank'
  | 'journal-entry'
  | 'truth-table'
  | 'ordering'
  | 'essay';

export type DifficultyLevel = 'mudah' | 'sedang' | 'sulit';

export type LogicGateKind = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR';

export interface LogicGateNode {
  id: string;
  gate: LogicGateKind;
  inputs: string[]; // variable names like 'x', 'y', 'z' or other gate node ids
  outputLabel?: string;
}

export type VisualSpec =
  | {
      kind: 'table';
      title?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      kind: 'quote';
      label?: string;
      text: string;
      source?: string;
    }
  | {
      kind: 'digraph';
      title?: string;
      nodes: string[];
      edges: [string, string][];
    }
  | {
      kind: 'venn';
      title?: string;
      sets: 2 | 3;
      labels: string[];
      regions: Record<string, string>;
      highlight?: string[];
    }
  | {
      kind: 'logic-gate';
      title?: string;
      inputs: string[];
      nodes: LogicGateNode[];
      outputId: string;
      outputName?: string;
    }
  | {
      kind: 'econ-chart';
      title?: string;
      chartType: 'ae-y' | 'injection-leakage' | 'mei' | 'gap';
      annotations?: Record<string, string>;
    };

export interface BaseQuestion {
  id: string;
  courseId: CourseId;
  topic: string;
  type: QuestionTypeId;
  difficulty: DifficultyLevel;
  instruction: string;
  prompt: string;
  visual?: VisualSpec;
  explanation: string;
}

export interface McqQuestion extends BaseQuestion {
  type: 'mcq';
  options: string[];
  correctIndex: number;
}

export interface MultiSelectQuestion extends BaseQuestion {
  type: 'multi-select';
  options: string[];
  correctIndices: number[];
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: 'true-false';
  statement: string;
  correctAnswer: boolean;
}

export interface MatchingQuestion extends BaseQuestion {
  type: 'matching';
  pairs: { left: string; right: string }[];
}

export interface FillBlankItem {
  label?: string;
  placeholder?: string;
  prefix?: string;
  suffix?: string;
  acceptedAnswers: string[];
  mode: 'number' | 'text';
}

export interface FillBlankQuestion extends BaseQuestion {
  type: 'fill-blank';
  blanks: FillBlankItem[];
}

export interface JournalEntryLine {
  side: 'debit' | 'credit';
  account: string;
  amount: number;
}

export interface JournalEntryQuestion extends BaseQuestion {
  type: 'journal-entry';
  availableAccounts: string[];
  expectedEntries: JournalEntryLine[];
  currency?: 'Rp' | 'USD';
}

export interface TruthTableQuestion extends BaseQuestion {
  type: 'truth-table';
  variables: string[];
  targetHeader: string;
  valueLabels: ['B', 'S'] | ['1', '0'];
  rows: { inputs: string[]; expected: string }[];
}

export interface OrderingQuestion extends BaseQuestion {
  type: 'ordering';
  items: string[];
}

export interface EssayRubricItem {
  id: string;
  label: string;
  weight: number; // positive integer weights summing to 100
  keywords: string[];
}

export type EssayCriterionStatus = 'full' | 'partial' | 'missing';

export interface EssayCriterionResult {
  id: string;
  label: string;
  weight: number;
  status: EssayCriterionStatus;
  reason: string;
}

export interface EssayGradeResult {
  score: number; // 0..100
  isCorrect: boolean; // score >= 70
  provider: 'gemini' | 'groq' | 'local';
  criteria: EssayCriterionResult[];
  feedback: string;
}

export interface EssayUserAnswer {
  text: string;
  grade?: EssayGradeResult;
}

export interface EssayQuestion extends BaseQuestion {
  type: 'essay';
  modelAnswer: string;
  rubric: EssayRubricItem[];
  minWords?: number;
  placeholder?: string;
}

export type Question =
  | McqQuestion
  | MultiSelectQuestion
  | TrueFalseQuestion
  | MatchingQuestion
  | FillBlankQuestion
  | JournalEntryQuestion
  | TruthTableQuestion
  | OrderingQuestion
  | EssayQuestion;

export type UserAnswer =
  | number // mcq
  | number[] // multi-select
  | boolean // true-false
  | Record<number, number> // matching: leftIndex -> rightOriginalIndex
  | string[] // fill-blank
  | { side: 'debit' | 'credit'; account: string; amount: string }[] // journal-entry
  | string[] // truth-table
  | number[] // ordering: array of original item indices in user order
  | EssayUserAnswer; // essay

export interface QuestionTypeMeta {
  type: QuestionTypeId;
  label: string;
  shortLabel: string;
  description: string;
  howToAnswer: string;
}

export interface SolvedExample {
  type: QuestionTypeId;
  note: string;
  question: Question;
}

export interface CourseDefinition {
  id: CourseId;
  name: string;
  shortName: string;
  subtitle: string;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  iconName: 'BookOpen' | 'Calculator' | 'TrendingUp' | 'Languages' | 'Cpu';
  topics: string[];
  questionTypeMeta: QuestionTypeMeta[];
  questions: Question[];
  solvedExamples: SolvedExample[];
}

export type QuizMode = 'practice' | 'exam';

export interface QuestionProgressRecord {
  correct: boolean;
  attempts: number;
  lastAnsweredAt: number;
}

export interface SessionHistoryItem {
  id: string;
  courseId: CourseId;
  mode: QuizMode;
  filterType: QuestionTypeId | 'mixed';
  topic?: string;
  score: number;
  total: number;
  durationSeconds: number;
  completedAt: number;
}

export interface CourseProgressState {
  answeredIds: Record<string, QuestionProgressRecord>;
  sessions: SessionHistoryItem[];
}

export type AllProgressState = Record<CourseId, CourseProgressState>;
