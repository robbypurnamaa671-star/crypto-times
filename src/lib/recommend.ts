import type { AppState, Lesson, LearningPath, Level } from '@/types';

const LEVEL_ORDER: Level[] = ['beginner', 'intermediate', 'advanced'];

/**
 * Up to `max` recommended lessons, in priority order:
 * 1. next unfinished lesson in the path of the last opened lesson,
 * 2. next unfinished lesson of each favorite path,
 * 3. first unfinished lesson of paths at the starting level, then higher levels, then lower, in curriculum order.
 */
export function recommendLessons(state: AppState, paths: LearningPath[], max = 3): Lesson[] {
  const done = state.progress.completedLessons;
  const out: Lesson[] = [];
  const add = (l: Lesson | undefined) => {
    if (l && !done[l.id] && !out.some((x) => x.id === l.id) && out.length < max) out.push(l);
  };
  const nextIn = (p: LearningPath | undefined) => p?.lessons.find((l) => !done[l.id]);

  const last = state.progress.lastLessonId;
  if (last) add(nextIn(paths.find((p) => p.lessons.some((l) => l.id === last))));
  for (const id of state.progress.favoritePaths) add(nextIn(paths.find((p) => p.id === id)));

  const start = LEVEL_ORDER.indexOf(state.prefs.startLevel);
  const levelOrder = [...LEVEL_ORDER.slice(start), ...LEVEL_ORDER.slice(0, start).reverse()];
  for (const level of levelOrder) for (const p of paths) if (p.level === level) add(nextIn(p));
  return out;
}

/** The lesson to show on "Continue learning", if any. */
export function continueLesson(state: AppState, paths: LearningPath[]): Lesson | undefined {
  const last = state.progress.lastLessonId;
  if (!last) return undefined;
  const path = paths.find((p) => p.lessons.some((l) => l.id === last));
  if (!path) return undefined;
  const lesson = path.lessons.find((l) => l.id === last)!;
  if (!state.progress.completedLessons[lesson.id]) return lesson;
  return path.lessons.find((l) => !state.progress.completedLessons[l.id]);
}

/** Favorite topics: starred paths first, then the paths with the most completed lessons. */
export function favoriteTopics(state: AppState, paths: LearningPath[], max = 3): LearningPath[] {
  const starred = paths.filter((p) => state.progress.favoritePaths.includes(p.id));
  const byActivity = paths
    .map((p) => ({ p, n: p.lessons.filter((l) => state.progress.completedLessons[l.id]).length }))
    .filter((x) => x.n > 0 && !starred.includes(x.p))
    .sort((a, b) => b.n - a.n)
    .map((x) => x.p);
  return [...starred, ...byActivity].slice(0, max);
}
