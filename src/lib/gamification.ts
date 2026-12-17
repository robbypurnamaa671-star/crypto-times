import type { AppState, Level } from '@/types';
import { addDays, dayKey, daysBetween } from './date';

/* ---------- XP rules ---------- */
export const XP = {
  lesson: { beginner: 20, intermediate: 30, advanced: 40 } as Record<Level, number>,
  checkpoint: 5,
  quizQuestion: 10,
  perfectQuiz: 20,
  dailyBase: 15,
  dailyPerCorrect: 5,
  simulation: 15,
} as const;

/* ---------- Knowledge levels ---------- */
export interface KnowledgeLevel {
  rank: number;
  name: string;
  minXp: number;
}

export const KNOWLEDGE_LEVELS: KnowledgeLevel[] = [
  { rank: 1, name: 'Newcomer', minXp: 0 },
  { rank: 2, name: 'Curious Mind', minXp: 100 },
  { rank: 3, name: 'Explorer', minXp: 250 },
  { rank: 4, name: 'Learner', minXp: 500 },
  { rank: 5, name: 'Practitioner', minXp: 900 },
  { rank: 6, name: 'Analyst', minXp: 1400 },
  { rank: 7, name: 'Scholar', minXp: 2000 },
  { rank: 8, name: 'Mentor', minXp: 2800 },
];

export function levelFor(xp: number) {
  let idx = 0;
  for (let i = 0; i < KNOWLEDGE_LEVELS.length; i++) if (xp >= KNOWLEDGE_LEVELS[i].minXp) idx = i;
  const current = KNOWLEDGE_LEVELS[idx];
  const next = KNOWLEDGE_LEVELS[idx + 1] ?? null;
  const progress = next ? (xp - current.minXp) / (next.minXp - current.minXp) : 1;
  return { current, next, progress: Math.max(0, Math.min(1, progress)), toNext: next ? next.minXp - xp : 0 };
}

/* ---------- Streaks ---------- */

/** Register learning activity on `today` (local YYYY-MM-DD). Pure. */
export function touchStreak(streak: AppState['streak'], today: string): AppState['streak'] {
  if (streak.lastActiveDay === today) return streak;
  let current = 1;
  if (streak.lastActiveDay) {
    const gap = daysBetween(streak.lastActiveDay, today);
    if (gap === 1) current = streak.current + 1;
    else if (gap <= 0) current = Math.max(1, streak.current); // clock moved backwards: keep streak
  }
  const activeDays = [...streak.activeDays.filter((d) => d !== today), today].slice(-90);
  return { current, longest: Math.max(streak.longest, current), lastActiveDay: today, activeDays };
}

/** Streak as it should be displayed today: broken if the last activity was before yesterday. */
export function displayStreak(streak: AppState['streak'], today: string): number {
  if (!streak.lastActiveDay) return 0;
  const gap = daysBetween(streak.lastActiveDay, today);
  return gap <= 1 ? streak.current : 0;
}

export function last14Days(today: string): string[] {
  return Array.from({ length: 14 }, (_, i) => addDays(today, i - 13));
}

/* ---------- XP helper ---------- */
export function addXp(state: AppState, amount: number, reason: string, now: Date): AppState {
  if (amount <= 0) return state;
  return {
    ...state,
    xp: {
      total: state.xp.total + amount,
      log: [{ at: now.toISOString(), amount, reason }, ...state.xp.log].slice(0, 200),
    },
  };
}

export function recordActivity(state: AppState, now: Date): AppState {
  return { ...state, streak: touchStreak(state.streak, dayKey(now)) };
}

/* ---------- Achievements ---------- */

export interface ContentCounts {
  lessons: number;
  sims: number;
  myths: number;
  pathLessons: Record<string, string[]>;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  test: (s: AppState, c: ContentCounts) => boolean;
}

const completedCount = (s: AppState) => Object.keys(s.progress.completedLessons).length;
const pathsDone = (s: AppState, c: ContentCounts) =>
  Object.values(c.pathLessons).filter((ids) => ids.every((id) => s.progress.completedLessons[id])).length;
const perfectQuizzes = (s: AppState) => Object.values(s.quizzes.best).filter((b) => b.total > 0 && b.score === b.total).length;

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first-lesson', title: 'First Step', description: 'Complete your first lesson.', icon: 'footprints', test: (s) => completedCount(s) >= 1 },
  { id: 'five-lessons', title: 'Getting Serious', description: 'Complete 5 lessons.', icon: 'book-open', test: (s) => completedCount(s) >= 5 },
  { id: 'twenty-lessons', title: 'Dedicated Learner', description: 'Complete 20 lessons.', icon: 'library', test: (s) => completedCount(s) >= 20 },
  { id: 'all-lessons', title: 'Graduate', description: 'Complete every lesson in the academy.', icon: 'graduation-cap', test: (s, c) => completedCount(s) >= c.lessons },
  { id: 'first-path', title: 'Path Finisher', description: 'Finish every lesson in one learning path.', icon: 'flag', test: (s, c) => pathsDone(s, c) >= 1 },
  { id: 'three-paths', title: 'Triple Path', description: 'Finish three learning paths.', icon: 'milestone', test: (s, c) => pathsDone(s, c) >= 3 },
  { id: 'first-quiz', title: 'Quiz Rookie', description: 'Finish your first quiz.', icon: 'list-checks', test: (s) => s.quizzes.attempts.length >= 1 },
  { id: 'perfect-quiz', title: 'Perfect Score', description: 'Answer every question in a quiz correctly.', icon: 'target', test: (s) => perfectQuizzes(s) >= 1 },
  { id: 'quiz-master', title: 'Quiz Master', description: 'Get a perfect score on 5 different quizzes.', icon: 'trophy', test: (s) => perfectQuizzes(s) >= 5 },
  { id: 'streak-3', title: 'On a Roll', description: 'Learn 3 days in a row.', icon: 'flame', test: (s) => s.streak.longest >= 3 },
  { id: 'streak-7', title: 'Week Strong', description: 'Learn 7 days in a row.', icon: 'flame', test: (s) => s.streak.longest >= 7 },
  { id: 'streak-30', title: 'Habit Formed', description: 'Learn 30 days in a row.', icon: 'flame', test: (s) => s.streak.longest >= 30 },
  { id: 'daily-1', title: 'Daily Habit', description: 'Complete a daily challenge.', icon: 'calendar-check', test: (s) => Object.keys(s.daily.history).length >= 1 },
  { id: 'daily-10', title: 'Daily Devotee', description: 'Complete 10 daily challenges.', icon: 'calendar-days', test: (s) => Object.keys(s.daily.history).length >= 10 },
  { id: 'first-sim', title: 'Simulation Starter', description: 'Explore your first simulation.', icon: 'flask', test: (s) => Object.keys(s.simsCompleted).length >= 1 },
  { id: 'all-sims', title: 'Chain Explorer', description: 'Explore every simulation.', icon: 'boxes', test: (s, c) => Object.keys(s.simsCompleted).length >= c.sims },
  { id: 'myth-buster', title: 'Myth Buster', description: 'Reveal the truth behind every myth.', icon: 'search-check', test: (s, c) => s.mythsRead.length >= c.myths },
  { id: 'word-collector', title: 'Word Collector', description: 'Save 10 favorite dictionary terms.', icon: 'star', test: (s) => Object.keys(s.favoriteTerms).length >= 10 },
  {
    id: 'security-minded',
    title: 'Security Minded',
    description: 'Finish the Security path and score 80%+ on its quiz.',
    icon: 'shield-check',
    test: (s, c) => {
      const done = (c.pathLessons.security ?? []).every((id) => s.progress.completedLessons[id]);
      const best = s.quizzes.best['path:security'];
      return done && !!best && best.score / best.total >= 0.8;
    },
  },
  { id: 'scholar', title: 'Scholar', description: 'Reach the Scholar knowledge level.', icon: 'award', test: (s) => s.xp.total >= 2000 },
];

/** Unlock any newly earned achievements. Returns the new state and the ids just unlocked. */
export function checkAchievements(state: AppState, counts: ContentCounts, now: Date): { state: AppState; unlocked: Achievement[] } {
  const unlocked = ACHIEVEMENTS.filter((a) => !state.achievements[a.id] && a.test(state, counts));
  if (!unlocked.length) return { state, unlocked };
  const achievements = { ...state.achievements };
  for (const a of unlocked) achievements[a.id] = now.toISOString();
  return { state: { ...state, achievements }, unlocked };
}
