import { Link } from 'react-router';
import { BookA, CalendarCheck, CircleCheck, Flame, FlaskConical, GraduationCap, Lightbulb, PlayCircle } from 'lucide-react';
import { useStore } from '@/state/AppStore';
import { allLessons, getPath, paths } from '@/content';
import { continueLesson, recommendLessons } from '@/lib/recommend';
import { displayStreak, levelFor } from '@/lib/gamification';
import { dayKey } from '@/lib/date';
import { Card, Disclaimer, LevelBadge, SectionTitle } from '@/components/ui';
import { PathTile } from '@/components/icons';
import { Logo } from '@/components/Logo';

function greeting() {
  const h = new Date().getHours();
  return h < 5 ? 'Good night' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export default function Home() {
  const { state } = useStore();
  const today = dayKey();
  const lvl = levelFor(state.xp.total);
  const streak = displayStreak(state.streak, today);
  const doneCount = Object.keys(state.progress.completedLessons).length;
  const cont = continueLesson(state, paths);
  const recs = recommendLessons(state, paths, 3).filter((l) => l.id !== cont?.id);
  const dailyDone = state.daily.history[today];

  return (
    <div className="pt-safe mx-auto max-w-2xl px-4 pb-6">
      <header className="flex items-center gap-3 pb-2 pt-4">
        <Logo size={40} />
        <div className="min-w-0 flex-1">
          <div className="text-sm text-muted">{greeting()}</div>
          <h1 className="text-xl font-extrabold tracking-tight">Crypto Times</h1>
        </div>
        <Link to="/progress" className="flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-sm font-bold ring-1 ring-border" aria-label={`${streak} day streak`}>
          <Flame className="size-4 text-streak" aria-hidden />
          {streak}
        </Link>
      </header>

      {/* Level card */}
      <Link to="/progress" className="mt-3 block">
        <Card className="bg-primary p-4 text-on-primary" style={{ background: 'linear-gradient(135deg, #4f5ff0, #0d9488)', border: 'none' }}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider opacity-80">Level {lvl.current.rank}</div>
              <div className="text-lg font-bold">{lvl.current.name}</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-extrabold">{state.xp.total}</div>
              <div className="text-xs opacity-80">XP</div>
            </div>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
            <div className="h-full rounded-full bg-white" style={{ width: `${Math.round(lvl.progress * 100)}%` }} />
          </div>
          <div className="mt-1.5 text-xs opacity-90">
            {lvl.next ? `${lvl.toNext} XP to ${lvl.next.name}` : 'Top level reached'} · {doneCount}/{allLessons.length} lessons
          </div>
        </Card>
      </Link>

      {/* Continue */}
      {cont && (
        <>
          <SectionTitle>Continue learning</SectionTitle>
          <Link to={`/lesson/${cont.id}`}>
            <Card className="flex items-center gap-3 p-4">
              <PathTile icon={getPath(cont.pathId)!.icon} color={getPath(cont.pathId)!.color} />
              <div className="min-w-0 flex-1">
                <div className="text-xs text-muted">{getPath(cont.pathId)!.title}</div>
                <div className="truncate font-semibold">{cont.title}</div>
              </div>
              <PlayCircle className="size-8 shrink-0 text-primary" aria-hidden />
            </Card>
          </Link>
        </>
      )}

      {/* Daily challenge */}
      <SectionTitle>Daily challenge</SectionTitle>
      <Link to="/daily">
        <Card className="flex items-center gap-3 p-4">
          <div className={`grid size-11 shrink-0 place-items-center rounded-xl ${dailyDone ? 'bg-good-soft text-good' : 'bg-warn-soft text-warn'}`}>
            {dailyDone ? <CircleCheck className="size-6" /> : <CalendarCheck className="size-6" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-semibold">{dailyDone ? 'Done for today' : '3 quick questions'}</div>
            <div className="text-sm text-muted">
              {dailyDone ? `You scored ${dailyDone.score}/${dailyDone.total}. New questions tomorrow.` : 'Keep your streak alive and earn bonus XP.'}
            </div>
          </div>
        </Card>
      </Link>

      {/* Recommended */}
      {recs.length > 0 && (
        <>
          <SectionTitle action={<Link to="/learn" className="text-sm font-semibold text-primary">All paths</Link>}>Recommended for you</SectionTitle>
          <div className="space-y-2">
            {recs.map((l) => {
              const p = getPath(l.pathId)!;
              return (
                <Link key={l.id} to={`/lesson/${l.id}`} className="card lazy-row flex items-center gap-3 p-3">
                  <PathTile icon={p.icon} color={p.color} size={40} />
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-semibold">{l.title}</div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <LevelBadge level={l.level} /> {l.minutes} min · {p.title}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </>
      )}

      {/* Quick grid */}
      <SectionTitle>Explore</SectionTitle>
      <div className="grid grid-cols-2 gap-3">
        {[
          { to: '/paths', icon: GraduationCap, t: 'Learning paths', s: `${paths.length} topics` },
          { to: '/dictionary', icon: BookA, t: 'Dictionary', s: 'Search terms' },
          { to: '/sims', icon: FlaskConical, t: 'Simulations', s: 'Learn by doing' },
          { to: '/knowledge', icon: Lightbulb, t: 'Myth Busters', s: 'Facts & history' },
        ].map(({ to, icon: I, t, s }) => (
          <Link key={to} to={to} className="card transition-soft p-4 active:scale-[0.98]">
            <I className="size-6 text-primary" aria-hidden />
            <div className="mt-2 font-semibold">{t}</div>
            <div className="text-xs text-muted">{s}</div>
          </Link>
        ))}
      </div>

      {doneCount === 0 && (
        <Card className="mt-4 p-4">
          <div className="font-semibold">New here?</div>
          <p className="mt-1 text-sm text-muted">Start with "What money actually does". Each lesson takes about five minutes.</p>
          <Link to={`/lesson/${allLessons[0].id}`} className="mt-3 inline-flex min-h-11 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-on-primary">
            Start first lesson
          </Link>
        </Card>
      )}

      <Disclaimer className="mt-8" />
    </div>
  );
}
