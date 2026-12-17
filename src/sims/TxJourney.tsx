import { useState } from 'react';
import { ArrowRight, Check, Clock, PenLine, Radio, Box, Send, Smartphone, User } from 'lucide-react';
import { Button, Card, cx } from '@/components/ui';
import type { SimProps } from './types';

const STEPS = [
  {
    title: 'Create',
    icon: Send,
    text: 'Alice\'s wallet builds a transaction: send 0.01 BTC to Bob\'s address, plus a small fee for the miner. Nothing has left her phone yet.',
  },
  {
    title: 'Sign',
    icon: PenLine,
    text: 'The wallet signs the transaction with Alice\'s private key. The signature proves she approved it, without revealing the key itself.',
  },
  {
    title: 'Broadcast',
    icon: Radio,
    text: 'The signed transaction is sent to a few nodes, which check the signature and that the coins are unspent, then pass it on to their peers.',
  },
  {
    title: 'Mempool',
    icon: Clock,
    text: 'Valid transactions wait in each node\'s mempool. Miners usually choose those paying the highest fee per byte first.',
  },
  {
    title: 'In a block',
    icon: Box,
    text: 'A miner includes the transaction in a block and finds a valid hash. The block spreads across the network: 1 confirmation.',
  },
  {
    title: 'Confirmations',
    icon: Check,
    text: 'Each new block on top adds a confirmation and makes reversal harder. Many services treat 6 confirmations (about an hour) as final.',
  },
];

export default function TxJourney({ onExplored }: SimProps) {
  const [step, setStep] = useState(0);
  const [confs, setConfs] = useState(0);
  const signed = step >= 1;
  const atEnd = step === STEPS.length - 1;

  const advance = () => {
    if (step < STEPS.length - 1) {
      const n = step + 1;
      setStep(n);
      if (n === 4) setConfs(1);
    }
  };
  const addBlock = () => {
    const n = Math.min(6, confs + 1);
    setConfs(n);
    if (n === 6) onExplored();
  };

  return (
    <div>
      {/* Stepper */}
      <ol className="no-scrollbar flex gap-1 overflow-x-auto pb-1" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className={cx('flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold', i === step ? 'bg-primary text-on-primary' : i < step ? 'bg-good-soft text-good' : 'bg-surface-2 text-muted')}>
            {i < step ? <Check className="size-3" /> : <span>{i + 1}</span>} {s.title}
          </li>
        ))}
      </ol>

      {/* Scene */}
      <Card className="mt-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col items-center gap-1">
            <div className="grid size-12 place-items-center rounded-full bg-primary-soft text-primary">
              <Smartphone className="size-6" />
            </div>
            <span className="text-xs font-semibold">Alice</span>
          </div>
          <div className="flex flex-1 flex-col items-center">
            <div className={cx('transition-soft rounded-lg border px-2 py-1 text-center font-mono text-[0.7rem]', signed ? 'border-good bg-good-soft' : 'border-border bg-surface-2')}>
              <div>to: bc1q…b0b</div>
              <div>0.01 BTC · fee 0.0001</div>
              <div className={signed ? 'text-good' : 'text-muted'}>{signed ? 'sig: 3045…a1f ✓' : 'unsigned'}</div>
            </div>
            <ArrowRight className={cx('mt-1 size-5', step >= 2 ? 'text-primary' : 'text-border')} />
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="grid size-12 place-items-center rounded-full bg-accent-soft text-accent">
              <User className="size-6" />
            </div>
            <span className="text-xs font-semibold">Bob</span>
          </div>
        </div>

        {/* Network row */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
          <div className={cx('rounded-lg p-2', step >= 2 ? 'bg-primary-soft text-primary' : 'bg-surface-2 text-muted')}>
            <Radio className="mx-auto mb-1 size-4" /> Nodes {step >= 2 ? 'verified ✓' : 'idle'}
          </div>
          <div className={cx('rounded-lg p-2', step === 3 ? 'animate-pulse-soft bg-warn-soft text-warn' : step > 3 ? 'bg-surface-2 text-muted' : 'bg-surface-2 text-muted')}>
            <Clock className="mx-auto mb-1 size-4" /> Mempool {step === 3 ? '(waiting)' : step > 3 ? '(picked)' : ''}
          </div>
          <div className={cx('rounded-lg p-2', confs > 0 ? 'bg-good-soft text-good' : 'bg-surface-2 text-muted')}>
            <Box className="mx-auto mb-1 size-4" /> {confs} conf.
          </div>
        </div>
        {step >= 4 && (
          <div className="mt-3 flex gap-1" aria-label={`${confs} confirmations`}>
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className={cx('transition-soft h-6 flex-1 rounded', i < confs ? 'bg-good' : 'bg-surface-2')} />
            ))}
          </div>
        )}
      </Card>

      <Card className="mt-3 p-4">
        <div className="font-semibold">
          Step {step + 1}: {STEPS[step].title}
        </div>
        <p className="mt-1 text-[0.95rem] text-muted">{STEPS[step].text}</p>
        {atEnd && confs >= 6 && <p className="mt-2 text-sm font-semibold text-good">6 confirmations: the payment is considered final.</p>}
      </Card>

      <div className="mt-4 flex gap-3">
        <Button variant="secondary" onClick={() => { setStep(0); setConfs(0); }}>
          Restart
        </Button>
        {!atEnd ? (
          <Button className="flex-1" onClick={advance}>
            Next step
          </Button>
        ) : (
          <Button className="flex-1" disabled={confs >= 6} onClick={addBlock}>
            Mine another block (+1 confirmation)
          </Button>
        )}
      </div>
    </div>
  );
}
