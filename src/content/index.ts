import type { GlossaryTerm, Lesson, LearningPath, Level, Question } from '@/types';
import { bitcoin, blockchain, fundamentals } from './paths/foundations';
import { security, terminology, wallets } from './paths/safety';
import { altcoins, ethereum, stablecoins } from './paths/ecosystem';
import { decentralization, marketCycles, miningStaking } from './paths/network';
import { defi, nfts, tokenomics } from './paths/advanced';
import { glossaryA } from './glossary-a';
import { glossaryB } from './glossary-b';

/** Curriculum order: this is also the order used for recommendations. */
export const paths: LearningPath[] = [
  fundamentals,
  blockchain,
  bitcoin,
  wallets,
  security,
  terminology,
  ethereum,
  altcoins,
  stablecoins,
  decentralization,
  miningStaking,
  marketCycles,
  defi,
  nfts,
  tokenomics,
];

export const allLessons: Lesson[] = paths.flatMap((p) => p.lessons);

const pathById = new Map(paths.map((p) => [p.id, p]));
const lessonById = new Map(allLessons.map((l) => [l.id, l]));

export const getPath = (id: string) => pathById.get(id);
export const getLesson = (id: string) => lessonById.get(id);

export function nextLessonInPath(lesson: Lesson): Lesson | undefined {
  const path = pathById.get(lesson.pathId);
  if (!path) return undefined;
  const i = path.lessons.findIndex((l) => l.id === lesson.id);
  return path.lessons[i + 1];
}

export const glossary: GlossaryTerm[] = [...glossaryA, ...glossaryB].sort((a, b) =>
  a.term.localeCompare(b.term, 'en', { sensitivity: 'base' }),
);
const termById = new Map(glossary.map((t) => [t.id, t]));
export const getTerm = (id: string) => termById.get(id);

export const LEVELS: Level[] = ['beginner', 'intermediate', 'advanced'];
export const LEVEL_LABEL: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

/* ---------- Quizzes ---------- */

export interface QuizDef {
  id: string;
  title: string;
  subtitle: string;
  level: Level;
  pathId?: string;
  questions: Question[];
}

export const allQuestions: Question[] = paths.flatMap((p) => p.quiz);

export const pathQuizzes: QuizDef[] = paths.map((p) => ({
  id: `path:${p.id}`,
  title: p.title,
  subtitle: `${p.quiz.length} questions`,
  level: p.level,
  pathId: p.id,
  questions: p.quiz,
}));

export const levelQuizzes: QuizDef[] = LEVELS.map((level) => {
  const qs = paths.filter((p) => p.level === level).flatMap((p) => p.quiz);
  return {
    id: `level:${level}`,
    title: `${LEVEL_LABEL[level]} mixed quiz`,
    subtitle: `10 random questions from ${qs.length}`,
    level,
    questions: qs,
  };
});

export function getQuiz(id: string): QuizDef | undefined {
  return [...pathQuizzes, ...levelQuizzes].find((q) => q.id === id);
}

export { myths, history, innovations, mistakes, scams, speculationVsResearch, knowledgeSections } from './knowledge';
