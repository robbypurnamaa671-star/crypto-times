import type { Question } from '@/types';
import { seeded, shuffle } from './random';

/** A question as shown to the user: options shuffled, answer index remapped. */
export interface PreparedQuestion extends Question {
  sourceId: string;
}

export function prepareQuestion(q: Question, rand: () => number): PreparedQuestion {
  const order = shuffle(
    q.options.map((_, i) => i),
    rand,
  );
  return {
    ...q,
    sourceId: q.id,
    options: order.map((i) => q.options[i]),
    answer: order.indexOf(q.answer),
  };
}

/** Pick `count` questions (all if count is omitted) and shuffle their options, reproducibly for a seed. */
export function buildQuiz(questions: Question[], seed: string, count?: number): PreparedQuestion[] {
  const rand = seeded(seed);
  const picked = count && count < questions.length ? shuffle(questions, rand).slice(0, count) : questions;
  return picked.map((q) => prepareQuestion(q, rand));
}

/** Three questions for a given local day, the same all day long. */
export function dailyQuestions(pool: Question[], day: string): PreparedQuestion[] {
  return buildQuiz(pool, `daily:${day}`, 3);
}
