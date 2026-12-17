import { useState } from 'react';
import { Link } from 'react-router';
import { Award, BarChart3, Bookmark, BookA, Flame, Info, Lock, Settings, Star } from 'lucide-react';
import { useStore } from '@/state/AppStore';
import { allLessons, getLesson, getPath, getQuiz, getTerm, paths } from '@/content';
import { ACHIEVEMENTS, KNOWLEDGE_LEVELS, displayStreak, last14Days, levelFor } from '@/lib/gamification';
import { favoriteTopics } from '@/lib/recommend';
import { dayKey, formatDate, formatRelative, parseDay } from '@/lib/date';
import { Page } from '@/components/layout';
import { Card, EmptyState, LinkCard, ProgressBar, SectionTitle, Segmented, cx } from '@/components/ui';
import { BADGE_ICONS, PathTile } from '@/components/icons';
import { Logo } from '@/components/Logo';

function useStats() {
  const { state } = useStore();
  const today = dayKey();
  const attempts = state.quizzes.attempts.filter((a) => !a.quizId.startsWith('daily'));
  const quizAvg = attempts.length ? Math.round((attempts.reduce((s, a) => s + a.score / a.total, 0) / attempts.length) * 100) : null;
  return {
    lessons: Object.keys(state.progress.completedLessons).length,
    streak: displayStreak(state.streak, today),
    longest: state.streak.longest,
    quizAvg,
    quizzes: attempts.length,
    badges: Object.keys(state.achievements).length,
    lvl: levelFor(state.xp.total),
  };
}

export function Me() {
  const { state } = useStore();
  const s = useStats();
  return (
    <Page title="You">
      <Card className="flex items-center gap-4 p-4">
        <Logo size={52} />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Level {s.lvl.current.rank}</div>
          <div className="text-lg font-bold">{s.lvl.current.name}</div>
          <ProgressBar value={s.lvl.progress} className="mt-1.5" />
          <div className="mt-1 text-xs text-muted">{s.lvl.next ? `${state.xp.total} XP · ${s.lvl.toNext} to ${s.lvl.next.name}` : `${state.xp.total} XP · top level`}</div>
        </div>
      </Card>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        <Card className="p-3">
          <div className="flex items-center justify-center gap-1 text-xl font-bold">
            <Flame className="size-5 text-streak" />
            {s.streak}
          </div>
          <div className="text-xs text-muted">day streak</div>
        </Card>
        <Card className="p-3">
          <div className="text-xl font-bold">{s.lessons}</div>
          <div className="text-xs text-muted">lessons</div>
        </Card>
        <Card className="p-3">
          <div className="text-xl font-bold">{s.badges}</div>
          <div className="text-xs text-muted">badges</div>
        </Card>
      </div>

      <div className="mt-4 space-y-2">
        {[
          { to: '/progress', icon: BarChart3, t: 'Learning progress', s: 'Stats, activity and history' },
          { to: '/achievements', icon: Award, t: 'Achievements', s: `${s.badges} of ${ACHIEVEMENTS.length} badges earned` },
          { to: '/bookmarks', icon: Bookmark, t: 'Bookmarks', s: 'Saved lessons and favorite terms' },
          { to: '/settings', icon: Settings, t: 'Settings', s: 'Theme, text size, reset' },
          { to: '/about', icon: Info, t: 'About & disclaimer', s: 'Privacy and educational use' },
        ].map(({ to, icon: I, t, s: sub }) => (
          <LinkCard key={to} to={to}>
            <div className="flex items-center gap-3">
              <I className="size-5 text-primary" aria-hidden />
              <div>
                <div className="font-semibold">{t}</div>
                <div className="text-xs text-muted">{sub}</div>
              </div>
            </div>
          </LinkCard>
        ))}
      </div>
    </Page>
  );
}

function ActivityChart() {
  const { state } = useStore();
  const days = last14Days(dayKey());
  // XP per day from the log, plus a mark for any active day.
  const xpByDay = new Map<string, number>();
  for (const e of state.xp.log) {
    const k = dayKey(new Date(e.at));
    xpByDay.set(k, (xpByDay.get(k) ?? 0) + e.amount);
  }
  const active = new Set(state.streak.activeDays);
  const max = Math.max(40, ...days.map((d) => xpByDay.get(d) ?? 0));
  return (
    <Card className="p-4">
      <div className="flex items-end gap-1.5" style={{ height: 110 }} role="img" aria-label="XP earned per day over the last 14 days">
        {days.map((d) => {
          const v = xpByDay.get(d) ?? 0;
          const h = v ? Math.max(6, (v / max) * 100) : active.has(d) ? 6 : 3;
          return (
            <div key={d} className="flex h-full flex-1 flex-col items-center justify-end" title={`${d}: ${v} XP`}>
              <div className={cx('w-full rounded-t', v || active.has(d) ? 'bg-primary' : 'bg-surface-2')} style={{ height: `${h}%` }} />
            </div>
          );
        })}
      </div>
      <div className="mt-1 flex gap-1.5">
        {days.map((d, i) => (
          <div key={d} className="flex-1 text-center text-[0.6rem] text-muted">
            {i % 2 === 1 ? parseDay(d).getDate() : ''}
          </div>
        ))}
      </div>
      <div className="mt-2 text-xs text-muted">XP earned per day, last 14 days</div>
    </Card>
  );
}

export function ProgressPage() {
  const { state } = useStore();
  const s = useStats();
  const favs = favoriteTopics(state, paths);
  return (
    <Page title="Learning progress" back>
      <Card className="p-4">
        <div className="flex items-baseline justify-between">
          <div className="text-lg font-bold">{s.lvl.current.name}</div>
          <div className="text-sm font-semibold text-primary">{state.xp.total} XP</div>
        </div>
        <ProgressBar value={s.lvl.progress} className="mt-2" />
        <div className="no-scrollbar mt-3 flex gap-1 overflow-x-auto">
          {KNOWLEDGE_LEVELS.map((l) => (
            <span key={l.rank} className={cx('shrink-0 rounded-full px-2 py-0.5 text-[0.65rem] font-semibold', state.xp.total >= l.minXp ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted')}>
              {l.rank}. {l.name}
            </span>
          ))}
        </div>
      </Card>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          ['Lessons completed', `${s.lessons}/${allLessons.length}`],
          ['Current streak', `${s.streak} day${s.streak === 1 ? '' : 's'}`],
          ['Longest streak', `${s.longest} day${s.longest === 1 ? '' : 's'}`],
          ['Quiz average', s.quizAvg === null ? '–' : `${s.quizAvg}%`],
          ['Quizzes taken', String(s.quizzes)],
          ['Daily challenges', String(Object.keys(state.daily.history).length)],
        ].map(([k, v]) => (
          <Card key={k} className="p-3">
            <div className="text-xs text-muted">{k}</div>
            <div className="text-lg font-bold">{v}</div>
          </Card>
        ))}
      </div>

      <SectionTitle>Activity</SectionTitle>
      <ActivityChart />

      <SectionTitle>Favorite topics</SectionTitle>
      {favs.length ? (
        <div className="flex flex-wrap gap-2">
          {favs.map((p) => (
            <Link key={p.id} to={`/path/${p.id}`} className="card flex items-center gap-2 px-3 py-2 text-sm font-semibold">
              <PathTile icon={p.icon} color={p.color} size={28} /> {p.title}
            </Link>
          ))}
        </div>
      ) : (
        <p className="px-1 text-sm text-muted">Star a learning path or complete a few lessons and your favorite topics will show here.</p>
      )}

      <SectionTitle>Paths</SectionTitle>
      <Card className="divide-y divide-border">
        {paths.map((p) => {
          const done = p.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
          const best = state.quizzes.best[`path:${p.id}`];
          return (
            <Link key={p.id} to={`/path/${p.id}`} className="lazy-row flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">{p.title}</div>
                <ProgressBar value={done / p.lessons.length} className="mt-1.5" color={p.color} />
              </div>
              <div className="w-16 text-right text-xs text-muted">
                {done}/{p.lessons.length}
                {best && <div>Quiz {best.score}/{best.total}</div>}
              </div>
            </Link>
          );
        })}
      </Card>

      <SectionTitle>Recent quizzes</SectionTitle>
      {state.quizzes.attempts.length ? (
        <Card className="divide-y divide-border">
          {state.quizzes.attempts.slice(0, 8).map((a, i) => (
            <div key={i} className="flex items-center justify-between px-4 py-2.5 text-sm">
              <span className="truncate">{a.quizId.startsWith('daily') ? 'Daily challenge' : getQuiz(a.quizId)?.title ?? a.quizId}</span>
              <span className="shrink-0 pl-2 font-semibold">
                {a.score}/{a.total} <span className="font-normal text-muted">· {formatRelative(a.date)}</span>
              </span>
            </div>
          ))}
        </Card>
      ) : (
        <p className="px-1 text-sm text-muted">No quizzes yet.</p>
      )}

      <SectionTitle>Learning history</SectionTitle>
      {state.xp.log.length ? (
        <Card className="divide-y divide-border">
          {state.xp.log.slice(0, 20).map((e, i) => (
            <div key={i} className="flex items-center justify-between gap-2 px-4 py-2.5 text-sm">
              <span className="min-w-0 truncate">{e.reason}</span>
              <span className="shrink-0 text-xs text-muted">
                <span className="font-semibold text-primary">+{e.amount}</span> · {formatRelative(e.at)}
              </span>
            </div>
          ))}
        </Card>
      ) : (
        <p className="px-1 text-sm text-muted">Your completed lessons, quizzes and challenges will appear here.</p>
      )}
    </Page>
  );
}

export function AchievementsPage() {
  const { state } = useStore();
  const earned = Object.keys(state.achievements).length;
  return (
    <Page title="Achievements" back>
      <p className="mb-4 text-sm text-muted">
        {earned} of {ACHIEVEMENTS.length} badges earned. Badges celebrate learning milestones only; they have no monetary value.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {ACHIEVEMENTS.map((a) => {
          const at = state.achievements[a.id];
          const Icon = BADGE_ICONS[a.icon] ?? Award;
          return (
            <Card key={a.id} className={cx('flex flex-col items-center p-4 text-center', !at && 'opacity-60')}>
              <div className={cx('relative grid size-14 place-items-center rounded-full', at ? 'bg-warn-soft text-warn' : 'bg-surface-2 text-muted')}>
                <Icon className="size-7" aria-hidden />
                {!at && <Lock className="absolute -bottom-0.5 -right-0.5 size-4 rounded-full bg-surface p-0.5" aria-label="Locked" />}
              </div>
              <div className="mt-2 text-sm font-bold">{a.title}</div>
              <div className="mt-0.5 text-xs text-muted">{a.description}</div>
              {at && <div className="mt-1 text-[0.65rem] font-semibold text-good">Earned {formatDate(at)}</div>}
            </Card>
          );
        })}
      </div>
    </Page>
  );
}

export function BookmarksPage() {
  const { state, toggleBookmark, toggleFavoriteTerm } = useStore();
  const [tab, setTab] = useState<'lessons' | 'terms'>('lessons');
  const lessons = Object.entries(state.bookmarks)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .map(([id]) => getLesson(id))
    .filter((l) => !!l);
  const terms = Object.entries(state.favoriteTerms)
    .sort((a, b) => b[1].localeCompare(a[1]))
    .map(([id]) => getTerm(id))
    .filter((t) => !!t);
  return (
    <Page title="Bookmarks" back>
      <Segmented
        label="Bookmark type"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'lessons', label: `Lessons (${lessons.length})` },
          { value: 'terms', label: `Terms (${terms.length})` },
        ]}
      />
      <div className="mt-4">
        {tab === 'lessons' &&
          (lessons.length ? (
            <div className="space-y-2">
              {lessons.map((l) => {
                const p = getPath(l.pathId)!;
                return (
                  <Card key={l.id} className="flex items-center gap-3 p-3">
                    <Link to={`/lesson/${l.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                      <PathTile icon={p.icon} color={p.color} size={40} />
                      <div className="min-w-0">
                        <div className="truncate font-semibold">{l.title}</div>
                        <div className="truncate text-xs text-muted">{p.title}</div>
                      </div>
                    </Link>
                    <button type="button" onClick={() => toggleBookmark(l.id)} aria-label="Remove bookmark" className="grid size-10 place-items-center text-primary">
                      <Bookmark className="size-5 fill-primary" />
                    </button>
                  </Card>
                );
              })}
            </div>
          ) : (
            <EmptyState icon={<Bookmark className="size-6" />} title="No saved lessons" text="Tap the bookmark icon at the top of any lesson to save it here." />
          ))}
        {tab === 'terms' &&
          (terms.length ? (
            <div className="space-y-2">
              {terms.map((t) => (
                <Card key={t.id} className="flex items-center gap-3 p-3">
                  <Link to={`/term/${t.id}`} className="min-w-0 flex-1">
                    <div className="font-semibold">{t.term}</div>
                    <div className="line-clamp-1 text-xs text-muted">{t.short}</div>
                  </Link>
                  <button type="button" onClick={() => toggleFavoriteTerm(t.id)} aria-label="Remove favorite" className="grid size-10 place-items-center">
                    <Star className="size-5 fill-streak text-streak" />
                  </button>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookA className="size-6" />}
              title="No favorite terms"
              text="Tap the star on any dictionary term to keep it here."
              action={
                <Link to="/dictionary" className="font-semibold text-primary">
                  Open dictionary
                </Link>
              }
            />
          ))}
      </div>
    </Page>
  );
}
