import type { AppState, Level, ThemePref } from '@/types';

/**
 * The only module that touches localStorage.
 * - One JSON document under KEY, with the previous good copy under BACKUP_KEY.
 * - On load: parse -> sanitize (fill defaults, drop junk) -> migrate.
 * - Corrupt data never crashes the app: backup is tried, then defaults.
 */
export const KEY = 'crypto-times:state';
export const BACKUP_KEY = 'crypto-times:state:backup';
export const CORRUPT_KEY = 'crypto-times:state:corrupt';
export const SCHEMA_VERSION = 1 as const;

export function defaultState(): AppState {
  return {
    schemaVersion: SCHEMA_VERSION,
    prefs: {
      theme: 'system',
      textSize: 'normal',
      reduceMotion: false,
      onboarded: false,
      disclaimerAcceptedAt: null,
      startLevel: 'beginner',
    },
    progress: { completedLessons: {}, checkpointsCorrect: [], lastLessonId: null, lessonOpenedAt: {}, favoritePaths: [] },
    quizzes: { attempts: [], best: {}, correctQuestionIds: [] },
    daily: { history: {} },
    bookmarks: {},
    favoriteTerms: {},
    simsCompleted: {},
    mythsRead: [],
    streak: { current: 0, longest: 0, lastActiveDay: null, activeDays: [] },
    xp: { total: 0, log: [] },
    achievements: {},
  };
}

/* ---------- tiny validators ---------- */
type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, d: string): string => (typeof v === 'string' ? v : d);
const num = (v: unknown, d: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const bool = (v: unknown, d: boolean): boolean => (typeof v === 'boolean' ? v : d);
const strArr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
const strRecord = (v: unknown): Record<string, string> => {
  const out: Record<string, string> = {};
  if (isObj(v)) for (const [k, val] of Object.entries(v)) if (typeof val === 'string') out[k] = val;
  return out;
};
const oneOf = <T extends string>(v: unknown, allowed: readonly T[], d: T): T =>
  allowed.includes(v as T) ? (v as T) : d;
const LEVELS: readonly Level[] = ['beginner', 'intermediate', 'advanced'];
const THEMES: readonly ThemePref[] = ['system', 'light', 'dark'];

/** Turn any parsed JSON into a valid AppState, keeping whatever is usable. */
export function sanitize(raw: unknown): AppState {
  const d = defaultState();
  if (!isObj(raw)) return d;
  const prefs = isObj(raw.prefs) ? raw.prefs : {};
  const progress = isObj(raw.progress) ? raw.progress : {};
  const quizzes = isObj(raw.quizzes) ? raw.quizzes : {};
  const daily = isObj(raw.daily) ? raw.daily : {};
  const streak = isObj(raw.streak) ? raw.streak : {};
  const xp = isObj(raw.xp) ? raw.xp : {};

  const best: AppState['quizzes']['best'] = {};
  if (isObj(quizzes.best))
    for (const [k, v] of Object.entries(quizzes.best))
      if (isObj(v)) best[k] = { score: num(v.score, 0), total: num(v.total, 0), date: str(v.date, '') };

  const dailyHistory: AppState['daily']['history'] = {};
  if (isObj(daily.history))
    for (const [k, v] of Object.entries(daily.history))
      if (isObj(v)) dailyHistory[k] = { score: num(v.score, 0), total: num(v.total, 0) };

  return {
    schemaVersion: SCHEMA_VERSION,
    prefs: {
      theme: oneOf(prefs.theme, THEMES, d.prefs.theme),
      textSize: oneOf(prefs.textSize, ['normal', 'large'] as const, 'normal'),
      reduceMotion: bool(prefs.reduceMotion, false),
      onboarded: bool(prefs.onboarded, false),
      disclaimerAcceptedAt: typeof prefs.disclaimerAcceptedAt === 'string' ? prefs.disclaimerAcceptedAt : null,
      startLevel: oneOf(prefs.startLevel, LEVELS, 'beginner'),
    },
    progress: {
      completedLessons: strRecord(progress.completedLessons),
      checkpointsCorrect: strArr(progress.checkpointsCorrect),
      lastLessonId: typeof progress.lastLessonId === 'string' ? progress.lastLessonId : null,
      lessonOpenedAt: strRecord(progress.lessonOpenedAt),
      favoritePaths: strArr(progress.favoritePaths),
    },
    quizzes: {
      attempts: Array.isArray(quizzes.attempts)
        ? quizzes.attempts
            .filter(isObj)
            .map((a) => ({ quizId: str(a.quizId, ''), score: num(a.score, 0), total: num(a.total, 0), date: str(a.date, '') }))
            .filter((a) => a.quizId && a.total > 0)
            .slice(0, 100)
        : [],
      best,
      correctQuestionIds: strArr(quizzes.correctQuestionIds),
    },
    daily: { history: dailyHistory },
    bookmarks: strRecord(raw.bookmarks),
    favoriteTerms: strRecord(raw.favoriteTerms),
    simsCompleted: strRecord(raw.simsCompleted),
    mythsRead: strArr(raw.mythsRead),
    streak: {
      current: Math.max(0, num(streak.current, 0)),
      longest: Math.max(0, num(streak.longest, 0)),
      lastActiveDay: typeof streak.lastActiveDay === 'string' ? streak.lastActiveDay : null,
      activeDays: strArr(streak.activeDays).slice(-90),
    },
    xp: {
      total: Math.max(0, num(xp.total, 0)),
      log: Array.isArray(xp.log)
        ? xp.log
            .filter(isObj)
            .map((e) => ({ at: str(e.at, ''), amount: num(e.amount, 0), reason: str(e.reason, '') }))
            .slice(0, 200)
        : [],
    },
    achievements: strRecord(raw.achievements),
  };
}

/** Forward migrations by schema version. v1 is the first; add steps here. */
export function migrate(raw: unknown): unknown {
  if (!isObj(raw)) return raw;
  // Example for the future: if (raw.schemaVersion === 1) raw = { ...raw, schemaVersion: 2, ... };
  return raw;
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

function tryParse(text: string | null): unknown | undefined {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export function loadState(): AppState {
  const ls = safeStorage();
  if (!ls) return defaultState();
  const mainText = ls.getItem(KEY);
  const main = tryParse(mainText);
  if (isObj(main)) return sanitize(migrate(main));
  if (mainText) {
    // Keep the unreadable text for diagnosis, then fall back to the backup.
    try {
      ls.setItem(CORRUPT_KEY, mainText);
    } catch {
      /* storage full: ignore */
    }
  }
  const backup = tryParse(ls.getItem(BACKUP_KEY));
  if (isObj(backup)) return sanitize(migrate(backup));
  return defaultState();
}

export function saveState(state: AppState): boolean {
  const ls = safeStorage();
  if (!ls) return false;
  try {
    const previous = ls.getItem(KEY);
    if (previous && tryParse(previous) !== undefined) ls.setItem(BACKUP_KEY, previous);
    ls.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState(): void {
  const ls = safeStorage();
  if (!ls) return;
  ls.removeItem(KEY);
  ls.removeItem(BACKUP_KEY);
  ls.removeItem(CORRUPT_KEY);
}
