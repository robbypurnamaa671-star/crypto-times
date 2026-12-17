import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { AppState, Level } from '@/types';
import { allLessons, getLesson, myths, paths } from '@/content';
import { clearState, defaultState, loadState, saveState } from '@/lib/storage';
import { XP, addXp, checkAchievements, levelFor, recordActivity, type ContentCounts } from '@/lib/gamification';
import { dayKey } from '@/lib/date';
import { SIMS } from '@/sims/registry';

export interface Toast {
  id: number;
  title: string;
  body?: string;
  kind: 'xp' | 'achievement' | 'level' | 'info';
}

export const COUNTS: ContentCounts = {
  lessons: allLessons.length,
  sims: SIMS.length,
  myths: myths.length,
  pathLessons: Object.fromEntries(paths.map((p) => [p.id, p.lessons.map((l) => l.id)])),
};

interface QuizResult {
  questionId: string;
  correct: boolean;
}

interface Store {
  state: AppState;
  toasts: Toast[];
  dismissToast: (id: number) => void;
  notify: (t: Omit<Toast, 'id'>) => void;
  setPrefs: (p: Partial<AppState['prefs']>) => void;
  finishOnboarding: (level: Level) => void;
  openLesson: (id: string) => void;
  completeLesson: (id: string) => void;
  answerCheckpoint: (lessonId: string, correct: boolean) => void;
  finishQuiz: (quizId: string, results: QuizResult[]) => number;
  finishDaily: (results: QuizResult[]) => number;
  completeSim: (id: string) => void;
  markMythRead: (id: string) => void;
  toggleBookmark: (lessonId: string) => void;
  toggleFavoriteTerm: (termId: string) => void;
  toggleFavoritePath: (pathId: string) => void;
  resetProgress: () => void;
}

const Ctx = createContext<Store | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const ref = useRef(state);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  const xpToast = useRef<{ id: number; amount: number } | null>(null);
  const notify = useCallback((t: Omit<Toast, 'id'>) => {
    // Consecutive XP gains merge into one toast ("+5 XP" then "+20 XP" shows "+25 XP").
    const live = xpToast.current;
    if (t.kind === 'xp' && live) {
      const amount = live.amount + Number(t.title.replace(/\D/g, ''));
      xpToast.current = { id: live.id, amount };
      setToasts((ts) => ts.map((x) => (x.id === live.id ? { ...x, title: `+${amount} XP` } : x)));
      return;
    }
    const id = ++toastId.current;
    if (t.kind === 'xp') xpToast.current = { id, amount: Number(t.title.replace(/\D/g, '')) };
    setToasts((ts) => [...ts.slice(-1), { ...t, id }]);
    window.setTimeout(() => {
      if (xpToast.current?.id === id) xpToast.current = null;
      setToasts((ts) => ts.filter((x) => x.id !== id));
    }, 2600);
  }, []);
  const dismissToast = useCallback((id: number) => setToasts((ts) => ts.filter((x) => x.id !== id)), []);

  /**
   * Apply a pure update, check achievements and level-ups, persist, and announce rewards.
   * Runs synchronously against the latest state (ref), so rapid taps never lose updates.
   */
  const commit = useCallback(
    (update: (s: AppState, now: Date) => AppState) => {
      const now = new Date();
      const prev = ref.current;
      const updated = update(prev, now);
      if (updated === prev) return prev;
      const { state: next, unlocked } = checkAchievements(updated, COUNTS, now);
      ref.current = next;
      saveState(next);
      setState(next);
      const gained = next.xp.total - prev.xp.total;
      if (gained > 0) notify({ kind: 'xp', title: `+${gained} XP` });
      const before = levelFor(prev.xp.total).current;
      const after = levelFor(next.xp.total).current;
      if (after.rank > before.rank) notify({ kind: 'level', title: `Level up: ${after.name}`, body: `You reached level ${after.rank}.` });
      for (const a of unlocked) notify({ kind: 'achievement', title: `Badge unlocked: ${a.title}`, body: a.description });
      return next;
    },
    [notify],
  );

  const store = useMemo<Store>(() => {
    const toggle = (rec: Record<string, string>, id: string, now: Date) => {
      const copy = { ...rec };
      if (copy[id]) delete copy[id];
      else copy[id] = now.toISOString();
      return copy;
    };
    const scoreQuiz = (s: AppState, quizId: string, results: QuizResult[], now: Date): AppState => {
      const known = new Set(s.quizzes.correctQuestionIds);
      const fresh = results.filter((r) => r.correct && !known.has(r.questionId)).map((r) => r.questionId);
      const score = results.filter((r) => r.correct).length;
      const total = results.length;
      const prevBest = s.quizzes.best[quizId];
      const perfectFirst = score === total && !(prevBest && prevBest.score === prevBest.total);
      let next: AppState = {
        ...s,
        quizzes: {
          attempts: [{ quizId, score, total, date: now.toISOString() }, ...s.quizzes.attempts].slice(0, 100),
          best:
            !prevBest || score / total > prevBest.score / prevBest.total
              ? { ...s.quizzes.best, [quizId]: { score, total, date: now.toISOString() } }
              : s.quizzes.best,
          correctQuestionIds: [...s.quizzes.correctQuestionIds, ...fresh],
        },
      };
      next = addXp(next, fresh.length * XP.quizQuestion, 'Quiz answers', now);
      if (perfectFirst && !quizId.startsWith('daily')) next = addXp(next, XP.perfectQuiz, 'Perfect quiz bonus', now);
      return recordActivity(next, now);
    };

    return {
      state,
      toasts,
      dismissToast,
      notify,
      setPrefs: (p) => commit((s) => ({ ...s, prefs: { ...s.prefs, ...p } })),
      finishOnboarding: (level) =>
        commit((s, now) => ({
          ...s,
          prefs: { ...s.prefs, onboarded: true, startLevel: level, disclaimerAcceptedAt: now.toISOString() },
        })),
      openLesson: (id) =>
        commit((s, now) =>
          s.progress.lastLessonId === id
            ? s
            : {
                ...s,
                progress: {
                  ...s.progress,
                  lastLessonId: id,
                  lessonOpenedAt: { ...s.progress.lessonOpenedAt, [id]: now.toISOString() },
                },
              },
        ),
      completeLesson: (id) =>
        commit((s, now) => {
          const lesson = getLesson(id);
          if (!lesson || s.progress.completedLessons[id]) return s;
          let next: AppState = {
            ...s,
            progress: { ...s.progress, completedLessons: { ...s.progress.completedLessons, [id]: now.toISOString() } },
          };
          next = addXp(next, XP.lesson[lesson.level], `Lesson: ${lesson.title}`, now);
          return recordActivity(next, now);
        }),
      answerCheckpoint: (lessonId, correct) =>
        commit((s, now) => {
          if (!correct || s.progress.checkpointsCorrect.includes(lessonId)) return s;
          const next = { ...s, progress: { ...s.progress, checkpointsCorrect: [...s.progress.checkpointsCorrect, lessonId] } };
          return addXp(next, XP.checkpoint, 'Checkpoint', now);
        }),
      finishQuiz: (quizId, results) => {
        const before = ref.current.xp.total;
        const after = commit((s, now) => scoreQuiz(s, quizId, results, now));
        return after.xp.total - before;
      },
      finishDaily: (results) => {
        const before = ref.current.xp.total;
        const after = commit((s, now) => {
          const day = dayKey(now);
          if (s.daily.history[day]) return s;
          const score = results.filter((r) => r.correct).length;
          let next = scoreQuiz(s, `daily:${day}`, results, now);
          next = { ...next, daily: { history: { ...next.daily.history, [day]: { score, total: results.length } } } };
          return addXp(next, XP.dailyBase + score * XP.dailyPerCorrect, 'Daily challenge', now);
        });
        return after.xp.total - before;
      },
      completeSim: (id) =>
        commit((s, now) => {
          if (s.simsCompleted[id]) return s;
          const next = { ...s, simsCompleted: { ...s.simsCompleted, [id]: now.toISOString() } };
          return recordActivity(addXp(next, XP.simulation, 'Simulation explored', now), now);
        }),
      markMythRead: (id) => commit((s) => (s.mythsRead.includes(id) ? s : { ...s, mythsRead: [...s.mythsRead, id] })),
      toggleBookmark: (lessonId) => commit((s, now) => ({ ...s, bookmarks: toggle(s.bookmarks, lessonId, now) })),
      toggleFavoriteTerm: (termId) => commit((s, now) => ({ ...s, favoriteTerms: toggle(s.favoriteTerms, termId, now) })),
      toggleFavoritePath: (pathId) =>
        commit((s) => {
          const fav = s.progress.favoritePaths;
          return {
            ...s,
            progress: { ...s.progress, favoritePaths: fav.includes(pathId) ? fav.filter((x) => x !== pathId) : [...fav, pathId] },
          };
        }),
      resetProgress: () => {
        clearState();
        const fresh = defaultState();
        // Keep display preferences and onboarding: reset means learning progress.
        const next: AppState = { ...fresh, prefs: { ...ref.current.prefs } };
        ref.current = next;
        saveState(next);
        setState(next);
      },
    };
  }, [state, toasts, commit, dismissToast, notify]);

  // Persist if another tab/webview instance changed storage (rare, harmless).
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'crypto-times:state') {
        const fresh = loadState();
        ref.current = fresh;
        setState(fresh);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside AppStoreProvider');
  return s;
}
