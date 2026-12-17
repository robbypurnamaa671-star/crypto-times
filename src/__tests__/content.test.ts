import { describe, expect, it } from 'vitest';
import { allLessons, allQuestions, getTerm, glossary, levelQuizzes, paths } from '@/content';
import { myths } from '@/content/knowledge';

describe('content integrity', () => {
  it('has 15 paths with 3 lessons and 6 quiz questions each', () => {
    expect(paths).toHaveLength(15);
    for (const p of paths) {
      expect(p.lessons.length).toBe(3);
      expect(p.quiz.length).toBe(6);
    }
  });

  it('uses unique ids everywhere', () => {
    const ids = (xs: { id: string }[]) => new Set(xs.map((x) => x.id)).size === xs.length;
    expect(ids(paths)).toBe(true);
    expect(ids(allLessons)).toBe(true);
    expect(ids(glossary)).toBe(true);
    expect(ids(myths)).toBe(true);
    const checkpointIds = allLessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'checkpoint' ? [b.question] : [])));
    expect(ids([...allQuestions, ...checkpointIds])).toBe(true);
  });

  it('every question has 4 options and a valid answer', () => {
    const checkpoints = allLessons.flatMap((l) => l.blocks.flatMap((b) => (b.type === 'checkpoint' ? [b.question] : [])));
    for (const q of [...allQuestions, ...checkpoints]) {
      expect(q.options, q.id).toHaveLength(4);
      expect(q.answer, q.id).toBeGreaterThanOrEqual(0);
      expect(q.answer, q.id).toBeLessThan(q.options.length);
      expect(new Set(q.options).size, q.id).toBe(4);
      expect(q.explanation.length, q.id).toBeGreaterThan(10);
    }
  });

  it('every lesson has an example and a checkpoint, and its terms exist', () => {
    for (const l of allLessons) {
      expect(l.blocks.some((b) => b.type === 'example'), l.id).toBe(true);
      expect(l.blocks.some((b) => b.type === 'checkpoint'), l.id).toBe(true);
      expect(l.takeaways.length, l.id).toBeGreaterThan(0);
      for (const t of l.terms) expect(getTerm(t), `${l.id} -> ${t}`).toBeDefined();
    }
  });

  it('glossary related terms all resolve and entries are complete', () => {
    for (const t of glossary) {
      expect(t.short && t.detail && t.example, t.id).toBeTruthy();
      for (const r of t.related) expect(getTerm(r), `${t.id} -> ${r}`).toBeDefined();
      expect(t.related).not.toContain(t.id);
    }
    expect(glossary.length).toBeGreaterThanOrEqual(70);
  });

  it('balances answer positions so the right answer is not always the same letter', () => {
    const counts = [0, 0, 0, 0];
    for (const q of allQuestions) counts[q.answer]++;
    // Options are shuffled at runtime anyway; this guards the source data from being lazy.
    expect(Math.max(...counts)).toBeLessThan(allQuestions.length * 0.8);
  });

  it('builds level quizzes with enough questions', () => {
    for (const q of levelQuizzes) expect(q.questions.length).toBeGreaterThanOrEqual(10);
  });

  it('contains no investment-advice language', () => {
    const text = JSON.stringify({ paths, glossary }).toLowerCase();
    for (const phrase of ['you should buy', 'price will', 'to the moon', 'buy now', 'best coin to']) {
      expect(text.includes(phrase), phrase).toBe(false);
    }
  });
});
