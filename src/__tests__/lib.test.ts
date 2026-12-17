import { beforeEach, describe, expect, it } from 'vitest';
import { sha256 } from '@/lib/sha256';
import { seeded, shuffle } from '@/lib/random';
import { buildQuiz, dailyQuestions } from '@/lib/quiz';
import { addDays, daysBetween } from '@/lib/date';
import { BACKUP_KEY, KEY, defaultState, loadState, sanitize, saveState } from '@/lib/storage';
import { ACHIEVEMENTS, checkAchievements, displayStreak, levelFor, touchStreak } from '@/lib/gamification';
import { continueLesson, recommendLessons } from '@/lib/recommend';
import { allLessons, allQuestions, paths } from '@/content';
import { sign, verify } from '@/sims/Keys';

describe('sha256', () => {
  it('matches known test vectors', () => {
    expect(sha256('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    expect(sha256('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
    expect(sha256('hello')).toBe('2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
    expect(sha256('Hello').startsWith('185f8db3')).toBe(true);
    expect(sha256('a'.repeat(1000))).toBe('41edece42d63e8d9bf515a9ba6932e1c20cbc9f5a5d134645adb5db1b9737ea3');
  });
});

describe('toy signatures', () => {
  it('verifies a signed message and rejects a tampered one', () => {
    const s = sign('Alice pays Bob 5 coins');
    expect(verify('Alice pays Bob 5 coins', s)).toBe(true);
    expect(verify('Alice pays Bob 500 coins', s)).toBe(false);
  });
});

describe('seeded shuffle and quizzes', () => {
  it('is deterministic for a seed', () => {
    expect(shuffle([1, 2, 3, 4, 5], seeded('x'))).toEqual(shuffle([1, 2, 3, 4, 5], seeded('x')));
  });
  it('keeps the correct answer when shuffling options', () => {
    const qs = buildQuiz(allQuestions, 'seed');
    qs.forEach((q) => {
      const original = allQuestions.find((o) => o.id === q.sourceId)!;
      expect(q.options[q.answer]).toBe(original.options[original.answer]);
    });
  });
  it('gives three stable daily questions per day', () => {
    const a = dailyQuestions(allQuestions, '2026-12-17');
    expect(a).toHaveLength(3);
    expect(dailyQuestions(allQuestions, '2026-12-17').map((q) => q.id)).toEqual(a.map((q) => q.id));
    expect(dailyQuestions(allQuestions, '2026-12-18').map((q) => q.id)).not.toEqual(a.map((q) => q.id));
  });
});

describe('dates', () => {
  it('counts days across month ends and DST', () => {
    expect(daysBetween('2026-12-31', '2027-01-01')).toBe(1);
    expect(daysBetween('2026-03-28', '2026-03-30')).toBe(2);
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
  });
});

describe('streaks', () => {
  const empty = defaultState().streak;
  it('starts, continues, and resets', () => {
    let s = touchStreak(empty, '2026-12-01');
    expect(s.current).toBe(1);
    s = touchStreak(s, '2026-12-01');
    expect(s.current).toBe(1);
    s = touchStreak(s, '2026-12-02');
    expect(s.current).toBe(2);
    s = touchStreak(s, '2026-12-05');
    expect(s.current).toBe(1);
    expect(s.longest).toBe(2);
  });
  it('shows a broken streak as 0 once a day is missed', () => {
    const s = touchStreak(touchStreak(empty, '2026-12-01'), '2026-12-02');
    expect(displayStreak(s, '2026-12-03')).toBe(2);
    expect(displayStreak(s, '2026-12-04')).toBe(0);
  });
});

describe('levels', () => {
  it('maps XP to levels', () => {
    expect(levelFor(0).current.name).toBe('Newcomer');
    expect(levelFor(99).current.rank).toBe(1);
    expect(levelFor(100).current.rank).toBe(2);
    expect(levelFor(5000).next).toBeNull();
    expect(levelFor(175).progress).toBeCloseTo(0.5);
  });
});

describe('achievements', () => {
  it('unlocks first-lesson once', () => {
    const counts = { lessons: 45, sims: 6, myths: 12, pathLessons: {} };
    const s = defaultState();
    s.progress.completedLessons['x'] = new Date().toISOString();
    const r1 = checkAchievements(s, counts, new Date());
    expect(r1.unlocked.map((a) => a.id)).toContain('first-lesson');
    const r2 = checkAchievements(r1.state, counts, new Date());
    expect(r2.unlocked).toHaveLength(0);
    expect(ACHIEVEMENTS.length).toBeGreaterThanOrEqual(18);
  });
});

describe('storage', () => {
  beforeEach(() => localStorage.clear());
  it('round-trips state', () => {
    const s = defaultState();
    s.xp.total = 123;
    saveState(s);
    expect(loadState().xp.total).toBe(123);
  });
  it('falls back to backup when main copy is corrupt', () => {
    const s = defaultState();
    s.xp.total = 50;
    saveState(s);
    s.xp.total = 60;
    saveState(s); // backup now holds 50
    localStorage.setItem(KEY, '{not json');
    expect(loadState().xp.total).toBe(50);
    expect(localStorage.getItem(BACKUP_KEY)).toBeTruthy();
  });
  it('sanitizes junk and fills defaults', () => {
    const s = sanitize({ prefs: { theme: 'neon', onboarded: true }, xp: { total: 'lots' }, bookmarks: { a: 1, b: '2026-01-01' } });
    expect(s.prefs.theme).toBe('system');
    expect(s.prefs.onboarded).toBe(true);
    expect(s.xp.total).toBe(0);
    expect(s.bookmarks).toEqual({ b: '2026-01-01' });
  });
  it('returns defaults with nothing stored', () => {
    expect(loadState()).toEqual(defaultState());
  });
});

describe('recommendations', () => {
  it('starts with the first beginner lesson', () => {
    const recs = recommendLessons(defaultState(), paths);
    expect(recs[0].id).toBe(allLessons[0].id);
    expect(recs).toHaveLength(3);
  });
  it('continues the last opened path and skips completed lessons', () => {
    const s = defaultState();
    const p = paths[4];
    s.progress.lastLessonId = p.lessons[0].id;
    s.progress.completedLessons[p.lessons[0].id] = 'x';
    expect(recommendLessons(s, paths)[0].id).toBe(p.lessons[1].id);
    expect(continueLesson(s, paths)?.id).toBe(p.lessons[1].id);
  });
  it('respects the starting level', () => {
    const s = defaultState();
    s.prefs.startLevel = 'advanced';
    expect(recommendLessons(s, paths)[0].pathId).toBe('defi');
  });
});
