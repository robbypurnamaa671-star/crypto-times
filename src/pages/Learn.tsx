import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Check, Circle, ListChecks, Lightbulb, PlayCircle, Star } from 'lucide-react';
import type { Level, LearningPath } from '@/types';
import { useStore } from '@/state/AppStore';
import { LEVELS, LEVEL_LABEL, allLessons, paths, getPath } from '@/content';
import { Page } from '@/components/layout';
import { Card, Disclaimer, LevelBadge, LinkCard, ProgressBar, ProgressRing, SectionTitle, Segmented, cx } from '@/components/ui';
import { PathTile } from '@/components/icons';
import NotFound from './NotFound';

function usePathProgress() {
  const { state } = useStore();
  return (p: LearningPath) => p.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
}

function PathCard({ path }: { path: LearningPath }) {
  const done = usePathProgress()(path);
  const total = path.lessons.length;
  return (
    <Link to={`/path/${path.id}`} className="card lazy-row transition-soft flex items-center gap-3 p-4 active:scale-[0.99]">
      <PathTile icon={path.icon} color={path.color} />
      <div className="min-w-0 flex-1">
        <div className="truncate font-semibold">{path.title}</div>
        <div className="truncate text-xs text-muted">{path.tagline}</div>
        <div className="mt-2 flex items-center gap-2">
          <ProgressBar value={done / total} className="flex-1" color={path.color} />
          <span className="text-xs font-semibold text-muted">
            {done}/{total}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function Learn() {
  const { state } = useStore();
  const [level, setLevel] = useState<'all' | Level>('all');
  const done = Object.keys(state.progress.completedLessons).length;
  const shown = level === 'all' ? paths : paths.filter((p) => p.level === level);
  const lessonsAtLevel = level === 'all' ? allLessons : allLessons.filter((l) => l.level === level);
  const doneAtLevel = lessonsAtLevel.filter((l) => state.progress.completedLessons[l.id]).length;

  return (
    <Page title="Learn">
      <Card className="flex items-center gap-4 p-4">
        <ProgressRing value={done / allLessons.length} size={64}>
          {Math.round((done / allLessons.length) * 100)}%
        </ProgressRing>
        <div>
          <div className="font-semibold">Crypto Learning Academy</div>
          <div className="text-sm text-muted">
            {done} of {allLessons.length} lessons complete across {paths.length} paths
          </div>
        </div>
      </Card>

      <div className="mt-4">
        <Segmented
          label="Filter by level"
          value={level}
          onChange={setLevel}
          options={[{ value: 'all', label: 'All' }, ...LEVELS.map((l) => ({ value: l, label: LEVEL_LABEL[l] }))]}
        />
      </div>
      {level !== 'all' && (
        <p className="mt-2 px-1 text-sm text-muted">
          {LEVEL_LABEL[level]} track: {doneAtLevel}/{lessonsAtLevel.length} lessons at this level done. Paths are grouped by their main level; lessons inside can step up.
        </p>
      )}

      <div className="mt-4 space-y-3">
        {shown.map((p) => (
          <PathCard key={p.id} path={p} />
        ))}
      </div>

      <SectionTitle>Go further</SectionTitle>
      <div className="space-y-3">
        <LinkCard to="/knowledge">
          <div className="flex items-center gap-3">
            <Lightbulb className="size-5 text-warn" aria-hidden />
            <div>
              <div className="font-semibold">Knowledge & Myth Busters</div>
              <div className="text-xs text-muted">Myths, history, innovations, scams</div>
            </div>
          </div>
        </LinkCard>
        <LinkCard to="/quizzes">
          <div className="flex items-center gap-3">
            <ListChecks className="size-5 text-primary" aria-hidden />
            <div>
              <div className="font-semibold">Quizzes</div>
              <div className="text-xs text-muted">Test yourself by path or level</div>
            </div>
          </div>
        </LinkCard>
      </div>
      <Disclaimer className="mt-8" />
    </Page>
  );
}

export function PathsList() {
  return (
    <Page title="Learning paths" back>
      {LEVELS.map((level) => (
        <section key={level}>
          <SectionTitle>{LEVEL_LABEL[level]}</SectionTitle>
          <div className="space-y-3">
            {paths
              .filter((p) => p.level === level)
              .map((p) => (
                <PathCard key={p.id} path={p} />
              ))}
          </div>
        </section>
      ))}
    </Page>
  );
}

export function PathDetail() {
  const { id = '' } = useParams();
  const path = getPath(id);
  const { state, toggleFavoritePath } = useStore();
  if (!path) return <NotFound />;
  const done = path.lessons.filter((l) => state.progress.completedLessons[l.id]).length;
  const nextId = path.lessons.find((l) => !state.progress.completedLessons[l.id])?.id;
  const fav = state.progress.favoritePaths.includes(path.id);
  const best = state.quizzes.best[`path:${path.id}`];

  return (
    <Page
      title={path.title}
      back
      action={
        <button
          type="button"
          onClick={() => toggleFavoritePath(path.id)}
          aria-pressed={fav}
          aria-label={fav ? 'Remove from favorite topics' : 'Add to favorite topics'}
          className="grid size-11 place-items-center rounded-full active:bg-surface-2"
        >
          <Star className={cx('size-5', fav ? 'fill-streak text-streak' : 'text-muted')} />
        </button>
      }
    >
      <Card className="p-4">
        <div className="flex items-center gap-4">
          <PathTile icon={path.icon} color={path.color} size={56} />
          <div className="min-w-0 flex-1">
            <LevelBadge level={path.level} />
            <div className="mt-1 text-sm text-muted">{path.tagline}</div>
          </div>
          <ProgressRing value={done / path.lessons.length} color={path.color}>
            {done}/{path.lessons.length}
          </ProgressRing>
        </div>
        <p className="mt-3 text-[0.95rem] leading-relaxed">{path.description}</p>
      </Card>

      <SectionTitle>Lessons</SectionTitle>
      <ol className="space-y-2">
        {path.lessons.map((l, i) => {
          const isDone = !!state.progress.completedLessons[l.id];
          const isNext = l.id === nextId;
          return (
            <li key={l.id}>
              <Link to={`/lesson/${l.id}`} className={cx('card flex items-center gap-3 p-3', isNext && 'ring-2 ring-primary')}>
                <span
                  className={cx(
                    'grid size-9 shrink-0 place-items-center rounded-full text-sm font-bold',
                    isDone ? 'bg-good-soft text-good' : isNext ? 'bg-primary text-on-primary' : 'bg-surface-2 text-muted',
                  )}
                >
                  {isDone ? <Check className="size-5" /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{l.title}</div>
                  <div className="flex items-center gap-2 text-xs text-muted">
                    <LevelBadge level={l.level} /> {l.minutes} min
                  </div>
                </div>
                {isNext ? <PlayCircle className="size-6 text-primary" aria-label="Up next" /> : isDone ? null : <Circle className="size-5 text-border" aria-hidden />}
              </Link>
            </li>
          );
        })}
      </ol>

      <SectionTitle>Path quiz</SectionTitle>
      <LinkCard to={`/quiz/path:${path.id}`}>
        <div className="font-semibold">{path.quiz.length}-question quiz</div>
        <div className="text-sm text-muted">{best ? `Best score: ${best.score}/${best.total}` : 'Test what you learned. You can take it any time.'}</div>
      </LinkCard>
      <Disclaimer className="mt-8" />
    </Page>
  );
}
