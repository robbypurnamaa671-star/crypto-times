import type { Block, Lesson, Level, Question } from '@/types';

/** Compact question builder: q(id, prompt, [options], answerIndex, explanation). */
export function q(id: string, prompt: string, options: string[], answer: number, explanation: string): Question {
  return { id, prompt, options, answer, explanation };
}

export const p = (text: string): Block => ({ type: 'p', text });
export const h = (text: string): Block => ({ type: 'h', text });
export const list = (...items: string[]): Block => ({ type: 'list', items });
export const example = (title: string, text: string): Block => ({ type: 'example', title, text });
export const analogy = (text: string): Block => ({ type: 'analogy', text });
export const info = (text: string): Block => ({ type: 'callout', tone: 'info', text });
export const warn = (text: string): Block => ({ type: 'callout', tone: 'warning', text });
export const diagram = (id: Extract<Block, { type: 'diagram' }>['id'], caption: string): Block => ({
  type: 'diagram',
  id,
  caption,
});
export const checkpoint = (question: Question): Block => ({ type: 'checkpoint', question });

export function lesson(
  pathId: string,
  id: string,
  meta: { title: string; summary: string; level: Level; minutes: number; terms?: string[] },
  blocks: Block[],
  takeaways: string[],
): Lesson {
  return { id: `${pathId}.${id}`, pathId, ...meta, terms: meta.terms ?? [], blocks, takeaways };
}
