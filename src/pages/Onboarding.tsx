import { useState } from 'react';
import { useNavigate } from 'react-router';
import { BookOpen, FlaskConical, GraduationCap, ShieldCheck, Sparkles, WifiOff } from 'lucide-react';
import type { Level } from '@/types';
import { useStore } from '@/state/AppStore';
import { Button, cx } from '@/components/ui';
import { allLessons, glossary, paths } from '@/content';
import { Logo } from '@/components/Logo';

const LEVEL_CHOICES: { value: Level; title: string; text: string }[] = [
  { value: 'beginner', title: 'Complete beginner', text: 'I\'m new to crypto. Start from the very basics.' },
  { value: 'intermediate', title: 'I know the basics', text: 'I know what Bitcoin and wallets are. Show me more.' },
  { value: 'advanced', title: 'Experienced learner', text: 'I want DeFi, tokenomics and deeper topics.' },
];

export default function Onboarding() {
  const { finishOnboarding, state } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [level, setLevel] = useState<Level>(state.prefs.startLevel);

  const finish = () => {
    finishOnboarding(level);
    navigate('/', { replace: true });
  };

  return (
    <div className="pt-safe mx-auto flex min-h-dvh max-w-md flex-col px-5 pb-6">
      <div className="flex items-center justify-center gap-2 pt-4" aria-label={`Step ${step + 1} of 3`}>
        {[0, 1, 2].map((i) => (
          <span key={i} className={cx('transition-soft h-1.5 rounded-full', i === step ? 'w-8 bg-primary' : 'w-4 bg-surface-2')} />
        ))}
      </div>

      {step === 0 && (
        <div className="animate-fade-up flex flex-1 flex-col">
          <div className="mt-10 flex flex-col items-center text-center">
            <Logo size={72} />
            <h1 className="mt-5 text-2xl font-extrabold tracking-tight">Crypto Times</h1>
            <p className="mt-1 font-medium text-primary">Learn Crypto Fundamentals</p>
            <p className="mt-4 text-muted">A pocket-sized crypto university. Understand how it all works before you ever put money in.</p>
          </div>
          <ul className="mt-8 space-y-3">
            {[
              { icon: GraduationCap, t: `${paths.length} learning paths, ${allLessons.length} short lessons` },
              { icon: BookOpen, t: `${glossary.length}+ term dictionary with examples` },
              { icon: FlaskConical, t: '6 hands-on blockchain simulations' },
              { icon: Sparkles, t: 'Quizzes, daily challenges, streaks and badges' },
              { icon: WifiOff, t: 'Works fully offline. No account needed.' },
            ].map(({ icon: I, t }) => (
              <li key={t} className="card flex items-center gap-3 px-4 py-3">
                <I className="size-5 shrink-0 text-primary" aria-hidden />
                <span className="text-sm font-medium">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <Button block onClick={() => setStep(1)}>
              Get started
            </Button>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="animate-fade-up flex flex-1 flex-col">
          <div className="mt-10 grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">
            <ShieldCheck className="size-7" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold tracking-tight">Education, not advice</h1>
          <p className="mt-3 text-muted">Crypto Times teaches how cryptocurrency and blockchain technology work. It is built to be clear about what it is not:</p>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            {[
              'No trading, buying or selling.',
              'No wallet connections, deposits or withdrawals.',
              'No investment recommendations or price predictions.',
              'No promises of financial returns.',
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl bg-warn-soft p-3 text-sm text-text">
            All content is for <strong>educational purposes only</strong> and is <strong>not financial or investment advice</strong>. Crypto assets are
            volatile and risky. Consider speaking with a licensed professional before making financial decisions.
          </p>
          <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-surface p-3">
            <input type="checkbox" className="mt-0.5 size-5 accent-[var(--primary)]" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
            <span className="text-sm font-medium">I understand that Crypto Times is for education only and does not give financial advice.</span>
          </label>
          <div className="mt-auto flex gap-3 pt-6">
            <Button variant="secondary" onClick={() => setStep(0)}>
              Back
            </Button>
            <Button className="flex-1" disabled={!agreed} onClick={() => setStep(2)}>
              Continue
            </Button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fade-up flex flex-1 flex-col">
          <h1 className="mt-10 text-2xl font-extrabold tracking-tight">Where should we start?</h1>
          <p className="mt-2 text-muted">This sets your recommendations. Every lesson stays open to you, and you can change this later in Settings.</p>
          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Starting level">
            {LEVEL_CHOICES.map((c) => (
              <button
                key={c.value}
                type="button"
                role="radio"
                aria-checked={level === c.value}
                onClick={() => setLevel(c.value)}
                className={cx('card transition-soft w-full p-4 text-left', level === c.value && 'border-primary ring-2 ring-primary')}
              >
                <div className="font-semibold">{c.title}</div>
                <div className="mt-0.5 text-sm text-muted">{c.text}</div>
              </button>
            ))}
          </div>
          <div className="mt-auto flex gap-3 pt-6">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button className="flex-1" onClick={finish}>
              Start learning
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
