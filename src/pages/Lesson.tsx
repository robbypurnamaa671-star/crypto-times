import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { Bookmark, CheckCircle2, CircleCheck, CircleX, Clock, Lightbulb, Info, ListChecks, Quote, TriangleAlert } from 'lucide-react';
import type { Block, Lesson, Question } from '@/types';
import { useStore } from '@/state/AppStore';
import { getLesson, getPath, getTerm, nextLessonInPath } from '@/content';
import { XP } from '@/lib/gamification';
import { Page } from '@/components/layout';
import { Button, Card, Disclaimer, LevelBadge, Rich, SectionTitle, cx } from '@/components/ui';
import { Diagram } from '@/components/Diagram';
import NotFound from './NotFound';

export function QuestionCard({
  question,
  onAnswer,
  label = 'Knowledge checkpoint',
}: {
  question: Question;
  onAnswer?: (correct: boolean) => void;
  label?: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  return (
    <Card className="my-5 p-4">
      <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
        <ListChecks className="size-4" aria-hidden />
        {label}
      </div>
      <div className="font-semibold">{question.prompt}</div>
      <div className="mt-3 space-y-2">
        {question.options.map((o, i) => {
          const isRight = i === question.answer;
          const isPicked = i === picked;
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => {
                setPicked(i);
                onAnswer?.(i === question.answer);
              }}
              className={cx(
                'transition-soft flex min-h-11 w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-[0.95rem]',
                !answered && 'border-border bg-surface active:bg-surface-2',
                answered && isRight && 'border-good bg-good-soft',
                answered && isPicked && !isRight && 'border-bad bg-bad-soft',
                answered && !isRight && !isPicked && 'border-border opacity-60',
              )}
            >
              <span className="flex-1">{o}</span>
              {answered && isRight && <CircleCheck className="size-5 shrink-0 text-good" aria-label="Correct answer" />}
              {answered && isPicked && !isRight && <CircleX className="size-5 shrink-0 text-bad" aria-label="Your answer" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className="animate-fade-up mt-3 rounded-xl bg-surface-2 p-3 text-sm" role="status">
          <span className={cx('font-semibold', picked === question.answer ? 'text-good' : 'text-bad')}>
            {picked === question.answer ? 'Correct. ' : 'Not quite. '}
          </span>
          {question.explanation}
        </div>
      )}
    </Card>
  );
}

function BlockView({ block, lesson }: { block: Block; lesson: Lesson }) {
  const { answerCheckpoint } = useStore();
  switch (block.type) {
    case 'p':
      return (
        <p className="my-3 text-[1.02rem] text-text/90">
          <Rich text={block.text} />
        </p>
      );
    case 'h':
      return <h2 className="mb-1 mt-6 text-lg font-bold">{block.text}</h2>;
    case 'list':
      return (
        <ul className="my-3 space-y-2">
          {block.items.map((it, i) => (
            <li key={i} className="flex gap-2.5 text-[1.02rem] text-text/90">
              <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-primary" />
              <span>
                <Rich text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    case 'example':
      return (
        <div className="my-4 rounded-2xl border border-accent/40 bg-accent-soft p-4">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Lightbulb className="size-4" aria-hidden /> Real-world example
          </div>
          <div className="font-semibold">{block.title}</div>
          <p className="mt-1 text-[0.95rem]">{block.text}</p>
        </div>
      );
    case 'analogy':
      return (
        <div className="my-4 flex gap-3 rounded-2xl bg-primary-soft p-4">
          <Quote className="size-5 shrink-0 text-primary" aria-hidden />
          <p className="text-[0.95rem] italic">{block.text}</p>
        </div>
      );
    case 'callout':
      return (
        <div className={cx('my-4 flex gap-3 rounded-2xl p-4', block.tone === 'warning' ? 'bg-warn-soft' : 'bg-surface-2')}>
          {block.tone === 'warning' ? <TriangleAlert className="size-5 shrink-0 text-warn" aria-hidden /> : <Info className="size-5 shrink-0 text-primary" aria-hidden />}
          <p className="text-[0.95rem]">
            <Rich text={block.text} />
          </p>
        </div>
      );
    case 'diagram':
      return <Diagram id={block.id} caption={block.caption} />;
    case 'checkpoint':
      return <QuestionCard question={block.question} onAnswer={(ok) => answerCheckpoint(lesson.id, ok)} />;
  }
}

export default function LessonPage() {
  const { id = '' } = useParams();
  const lesson = getLesson(id);
  const navigate = useNavigate();
  const { state, openLesson, completeLesson, toggleBookmark } = useStore();

  useEffect(() => {
    if (lesson) openLesson(lesson.id);
  }, [lesson, openLesson]);

  if (!lesson) return <NotFound />;
  const path = getPath(lesson.pathId)!;
  const done = !!state.progress.completedLessons[lesson.id];
  const bookmarked = !!state.bookmarks[lesson.id];
  const next = nextLessonInPath(lesson);
  const index = path.lessons.findIndex((l) => l.id === lesson.id);

  return (
    <Page
      title={path.title}
      back={`/path/${path.id}`}
      action={
        <button
          type="button"
          onClick={() => toggleBookmark(lesson.id)}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}
          className="grid size-11 place-items-center rounded-full active:bg-surface-2"
        >
          <Bookmark className={cx('size-5', bookmarked ? 'fill-primary text-primary' : 'text-muted')} />
        </button>
      }
    >
      <article className="prose-lesson animate-fade-up">
        <div className="flex items-center gap-2 text-xs text-muted">
          <LevelBadge level={lesson.level} />
          <Clock className="size-3.5" aria-hidden /> {lesson.minutes} min · Lesson {index + 1} of {path.lessons.length}
        </div>
        <h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-tight">{lesson.title}</h1>
        <p className="mt-1 text-muted">{lesson.summary}</p>

        {lesson.blocks.map((b, i) => (
          <BlockView key={`${lesson.id}-${i}`} block={b} lesson={lesson} />
        ))}

        <Card className="mt-6 p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Key takeaways</div>
          <ul className="space-y-2">
            {lesson.takeaways.map((t) => (
              <li key={t} className="flex gap-2 text-[0.95rem]">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-good" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </Card>

        {lesson.terms.length > 0 && (
          <>
            <SectionTitle>Terms in this lesson</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {lesson.terms.map((tid) => {
                const t = getTerm(tid);
                return t ? (
                  <Link key={tid} to={`/term/${tid}`} className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium">
                    {t.term}
                  </Link>
                ) : null;
              })}
            </div>
          </>
        )}
      </article>

      <div className="mt-8 space-y-3">
        {!done ? (
          <Button block onClick={() => completeLesson(lesson.id)}>
            Complete lesson · +{XP.lesson[lesson.level]} XP
          </Button>
        ) : (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-good-soft p-3 font-semibold text-good" role="status">
            <CircleCheck className="size-5" /> Lesson complete
          </div>
        )}
        {next ? (
          <Button block variant="secondary" onClick={() => navigate(`/lesson/${next.id}`, { replace: true })}>
            Next: {next.title}
          </Button>
        ) : (
          <Button block variant="secondary" onClick={() => navigate(`/quiz/path:${path.id}`)}>
            Take the {path.title} quiz
          </Button>
        )}
      </div>
      <Disclaimer className="mt-8" />
    </Page>
  );
}
