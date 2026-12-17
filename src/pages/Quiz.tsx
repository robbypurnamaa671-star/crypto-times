import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { CalendarCheck, CircleCheck, CircleX, RotateCcw, Trophy } from 'lucide-react';
import { useStore } from '@/state/AppStore';
import { LEVELS, LEVEL_LABEL, allQuestions, getQuiz, levelQuizzes, pathQuizzes } from '@/content';
import { buildQuiz, dailyQuestions, type PreparedQuestion } from '@/lib/quiz';
import { dayKey } from '@/lib/date';
import { Page } from '@/components/layout';
import { Button, Card, Disclaimer, LevelBadge, ProgressBar, ProgressRing, SectionTitle, cx } from '@/components/ui';
import { PathTile } from '@/components/icons';
import { getPath } from '@/content';
import NotFound from './NotFound';

export function QuizList() {
  const { state } = useStore();
  const attempts = state.quizzes.attempts.filter((a) => !a.quizId.startsWith('daily'));
  const avg = attempts.length ? Math.round((attempts.reduce((s, a) => s + a.score / a.total, 0) / attempts.length) * 100) : null;
  return (
    <Page title="Quizzes" back>
      <Card className="flex items-center gap-4 p-4">
        <ProgressRing value={(avg ?? 0) / 100} size={60}>
          {avg === null ? '–' : `${avg}%`}
        </ProgressRing>
        <div>
          <div className="font-semibold">Average score</div>
          <div className="text-sm text-muted">
            {attempts.length} quiz{attempts.length === 1 ? '' : 'zes'} taken · {state.quizzes.correctQuestionIds.length}/{allQuestions.length} questions mastered
          </div>
        </div>
      </Card>

      <SectionTitle>Mixed by level</SectionTitle>
      <div className="space-y-2">
        {levelQuizzes.map((q) => (
          <Link key={q.id} to={`/quiz/${q.id}`} className="card flex items-center gap-3 p-3">
            <LevelBadge level={q.level} />
            <div className="min-w-0 flex-1 text-sm font-semibold">{q.subtitle}</div>
            <div className="shrink-0 text-xs text-muted">{state.quizzes.best[q.id] ? `Best ${state.quizzes.best[q.id].score}/10` : 'Not taken'}</div>
          </Link>
        ))}
      </div>

      {LEVELS.map((level) => (
        <section key={level}>
          <SectionTitle>{LEVEL_LABEL[level]} paths</SectionTitle>
          <div className="space-y-2">
            {pathQuizzes
              .filter((q) => q.level === level)
              .map((q) => {
                const p = getPath(q.pathId!)!;
                const best = state.quizzes.best[q.id];
                return (
                  <Link key={q.id} to={`/quiz/${q.id}`} className="card lazy-row flex items-center gap-3 p-3">
                    <PathTile icon={p.icon} color={p.color} size={40} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold">{q.title}</div>
                      <div className="text-xs text-muted">{q.subtitle}</div>
                    </div>
                    {best ? (
                      <span className={cx('rounded-full px-2 py-1 text-xs font-bold', best.score === best.total ? 'bg-good-soft text-good' : 'bg-surface-2 text-muted')}>
                        {best.score}/{best.total}
                      </span>
                    ) : null}
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </Page>
  );
}

interface RunnerProps {
  questions: PreparedQuestion[];
  title: string;
  onFinish: (results: { questionId: string; correct: boolean }[]) => number;
  onRetry?: () => void;
  doneLabel?: string;
}

function QuizRunner({ questions, title, onFinish, onRetry, doneLabel = 'Back to quizzes' }: RunnerProps) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState<{ xp: number } | null>(null);
  const q = questions[index];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((a) => [...a, i]);
  };
  const next = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPicked(null);
      window.scrollTo(0, 0);
      return;
    }
    const results = questions.map((qq, i) => ({ questionId: qq.sourceId, correct: answers[i] === qq.answer }));
    setFinished({ xp: onFinish(results) });
    window.scrollTo(0, 0);
  };

  if (finished) {
    const score = questions.filter((qq, i) => answers[i] === qq.answer).length;
    const pct = score / questions.length;
    return (
      <div className="animate-fade-up">
        <Card className="flex flex-col items-center p-6 text-center">
          <ProgressRing value={pct} size={96} stroke={8} color={pct >= 0.8 ? 'var(--good)' : 'var(--primary)'}>
            <span className="text-xl">{Math.round(pct * 100)}%</span>
          </ProgressRing>
          <div className="mt-3 text-xl font-bold">
            {score} of {questions.length} correct
          </div>
          <div className="mt-1 text-sm text-muted">
            {pct === 1 ? 'Perfect score. Excellent work!' : pct >= 0.8 ? 'Great result. You know this well.' : pct >= 0.5 ? 'Good effort. Review the explanations below.' : 'Keep going. Revisit the lessons and try again.'}
          </div>
          <div className="mt-3 flex items-center gap-1.5 rounded-full bg-primary-soft px-3 py-1 text-sm font-bold text-primary">
            <Trophy className="size-4" /> +{finished.xp} XP
          </div>
          {finished.xp === 0 && <div className="mt-2 text-xs text-muted">XP is earned once per question, so retakes improve your score, not your XP.</div>}
        </Card>

        <SectionTitle>Review</SectionTitle>
        <div className="space-y-2">
          {questions.map((qq, i) => {
            const ok = answers[i] === qq.answer;
            return (
              <Card key={qq.id + i} className="p-4">
                <div className="flex gap-2">
                  {ok ? <CircleCheck className="size-5 shrink-0 text-good" aria-label="Correct" /> : <CircleX className="size-5 shrink-0 text-bad" aria-label="Incorrect" />}
                  <div className="text-sm font-semibold">{qq.prompt}</div>
                </div>
                {!ok && <div className="mt-2 text-sm text-bad">Your answer: {qq.options[answers[i]]}</div>}
                <div className="mt-1 text-sm text-good">Answer: {qq.options[qq.answer]}</div>
                <div className="mt-1 text-sm text-muted">{qq.explanation}</div>
              </Card>
            );
          })}
        </div>
        <div className="mt-6 space-y-3">
          {onRetry && (
            <Button block variant="secondary" onClick={onRetry}>
              <RotateCcw className="size-4" /> Try again
            </Button>
          )}
          <Button block onClick={() => navigate(-1)}>
            {doneLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <ProgressBar value={index / questions.length} className="flex-1" />
        <span className="text-sm font-semibold text-muted">
          {index + 1}/{questions.length}
        </span>
      </div>
      <div className="mt-1 text-xs text-muted">{title}</div>
      <div key={q.id + index} className="animate-fade-up">
        <h2 className="mt-5 text-xl font-bold leading-snug">{q.prompt}</h2>
        <div className="mt-5 space-y-2.5">
          {q.options.map((o, i) => {
            const answered = picked !== null;
            const isRight = i === q.answer;
            const isPicked = i === picked;
            return (
              <button
                key={i}
                type="button"
                onClick={() => choose(i)}
                disabled={answered}
                className={cx(
                  'transition-soft flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-3 text-left font-medium',
                  !answered && 'border-border bg-surface active:bg-surface-2',
                  answered && isRight && 'border-good bg-good-soft',
                  answered && isPicked && !isRight && 'border-bad bg-bad-soft',
                  answered && !isRight && !isPicked && 'border-border opacity-55',
                )}
              >
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-surface-2 text-sm font-bold">{String.fromCharCode(65 + i)}</span>
                <span className="flex-1">{o}</span>
                {answered && isRight && <CircleCheck className="size-5 text-good" />}
                {answered && isPicked && !isRight && <CircleX className="size-5 text-bad" />}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div className="animate-fade-up mt-4 rounded-xl bg-surface-2 p-4 text-[0.95rem]" role="status">
            <span className={cx('font-semibold', picked === q.answer ? 'text-good' : 'text-bad')}>{picked === q.answer ? 'Correct! ' : 'Not quite. '}</span>
            {q.explanation}
          </div>
        )}
        <Button block className="mt-6" disabled={picked === null} onClick={next}>
          {index + 1 < questions.length ? 'Next question' : 'See results'}
        </Button>
      </div>
    </div>
  );
}

export function QuizPage() {
  const { id = '' } = useParams();
  const quiz = getQuiz(id);
  const { state, finishQuiz } = useStore();
  const [round, setRound] = useState(0);
  const attemptsSoFar = useMemo(() => state.quizzes.attempts.filter((a) => a.quizId === id).length, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const questions = useMemo(
    () => (quiz ? buildQuiz(quiz.questions, `${quiz.id}:${attemptsSoFar + round}`, quiz.id.startsWith('level:') ? 10 : undefined) : []),
    [quiz, attemptsSoFar, round],
  );
  if (!quiz) return <NotFound />;
  return (
    <Page title={quiz.title} back>
      <QuizRunner key={round} questions={questions} title={quiz.title} onFinish={(r) => finishQuiz(quiz.id, r)} onRetry={() => setRound((r) => r + 1)} />
    </Page>
  );
}

function msToMidnight() {
  const now = new Date();
  const m = new Date(now);
  m.setHours(24, 0, 0, 0);
  return m.getTime() - now.getTime();
}

export function DailyPage() {
  const { state, finishDaily } = useStore();
  const day = dayKey();
  const done = state.daily.history[day];
  const [started, setStarted] = useState(false);
  const questions = useMemo(() => dailyQuestions(allQuestions, day), [day]);
  const total = Object.keys(state.daily.history).length;

  if (started)
    return (
      <Page title="Daily challenge" back>
        <QuizRunner questions={questions} title={`Daily challenge · ${new Date().toLocaleDateString(undefined, { day: 'numeric', month: 'long' })}`} onFinish={finishDaily} doneLabel="Done" />
      </Page>
    );

  const h = Math.floor(msToMidnight() / 3_600_000);
  const m = Math.floor((msToMidnight() % 3_600_000) / 60_000);
  return (
    <Page title="Daily challenge" back>
      <Card className="flex flex-col items-center p-6 text-center">
        <div className={cx('grid size-16 place-items-center rounded-2xl', done ? 'bg-good-soft text-good' : 'bg-warn-soft text-warn')}>
          {done ? <CircleCheck className="size-8" /> : <CalendarCheck className="size-8" />}
        </div>
        <h2 className="mt-4 text-xl font-bold">{done ? 'Challenge complete' : 'Today\'s challenge'}</h2>
        <p className="mt-1 text-sm text-muted">
          {done
            ? `You scored ${done.score}/${done.total}. A new challenge unlocks in ${h}h ${m}m.`
            : 'Three questions drawn from across the academy. Complete it to keep your streak and earn 15 XP plus 5 XP per correct answer.'}
        </p>
        {!done && (
          <Button className="mt-5" onClick={() => setStarted(true)}>
            Start challenge
          </Button>
        )}
      </Card>
      <p className="mt-4 text-center text-sm text-muted">Daily challenges completed: {total}</p>
      <Disclaimer className="mt-6" />
    </Page>
  );
}
