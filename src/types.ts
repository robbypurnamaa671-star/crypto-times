export type Level = 'beginner' | 'intermediate' | 'advanced';

export type DiagramId =
  | 'central-vs-decentral'
  | 'chain'
  | 'tx-lifecycle'
  | 'key-pair'
  | 'halving'
  | 'pow-vs-pos'
  | 'stablecoin-types'
  | 'amm'
  | 'market-cycle'
  | 'token-supply'
  | 'wallet-types'
  | 'layers';

export interface Question {
  id: string;
  prompt: string;
  options: string[];
  /** Index into options of the correct answer. */
  answer: number;
  explanation: string;
}

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'example'; title: string; text: string }
  | { type: 'analogy'; text: string }
  | { type: 'callout'; tone: 'info' | 'warning'; text: string }
  | { type: 'diagram'; id: DiagramId; caption: string }
  | { type: 'checkpoint'; question: Question };

export interface Lesson {
  id: string;
  pathId: string;
  title: string;
  summary: string;
  level: Level;
  minutes: number;
  blocks: Block[];
  takeaways: string[];
  /** Glossary term ids. */
  terms: string[];
}

export type PathIcon =
  | 'coins'
  | 'blocks'
  | 'bitcoin'
  | 'wallet'
  | 'shield'
  | 'book'
  | 'code'
  | 'layers'
  | 'anchor'
  | 'network'
  | 'pickaxe'
  | 'waves'
  | 'repeat'
  | 'image'
  | 'pie';

export interface LearningPath {
  id: string;
  title: string;
  tagline: string;
  description: string;
  level: Level;
  icon: PathIcon;
  /** Hue used for the path tile, as a CSS color. */
  color: string;
  lessons: Lesson[];
  quiz: Question[];
}

export type TermCategory =
  | 'Basics'
  | 'Bitcoin'
  | 'Ethereum'
  | 'Security'
  | 'DeFi'
  | 'Markets'
  | 'Tokens & NFTs'
  | 'Technology';

export interface GlossaryTerm {
  id: string;
  term: string;
  aka?: string[];
  category: TermCategory;
  short: string;
  detail: string;
  example: string;
  related: string[];
}

export interface Myth {
  id: string;
  myth: string;
  reality: string;
  detail: string;
}

export interface HistoryEvent {
  date: string;
  title: string;
  text: string;
}

export interface InfoCard {
  title: string;
  text: string;
  points?: string[];
}

export type SimId = 'tx-journey' | 'chain' | 'mining' | 'wallet' | 'keys' | 'consensus';

/* ---------- Persisted state ---------- */

export type ThemePref = 'system' | 'light' | 'dark';

export interface QuizAttempt {
  quizId: string;
  score: number;
  total: number;
  date: string;
}

export interface XpEvent {
  at: string;
  amount: number;
  reason: string;
}

export interface AppState {
  schemaVersion: 1;
  prefs: {
    theme: ThemePref;
    textSize: 'normal' | 'large';
    reduceMotion: boolean;
    onboarded: boolean;
    disclaimerAcceptedAt: string | null;
    startLevel: Level;
  };
  progress: {
    completedLessons: Record<string, string>;
    checkpointsCorrect: string[];
    lastLessonId: string | null;
    lessonOpenedAt: Record<string, string>;
    favoritePaths: string[];
  };
  quizzes: {
    attempts: QuizAttempt[];
    best: Record<string, { score: number; total: number; date: string }>;
    correctQuestionIds: string[];
  };
  daily: { history: Record<string, { score: number; total: number }> };
  bookmarks: Record<string, string>;
  favoriteTerms: Record<string, string>;
  simsCompleted: Record<string, string>;
  mythsRead: string[];
  streak: { current: number; longest: number; lastActiveDay: string | null; activeDays: string[] };
  xp: { total: number; log: XpEvent[] };
  achievements: Record<string, string>;
}
