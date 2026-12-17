import { useEffect, useRef, useState } from 'react';
import { CircleCheck, Database, KeyRound, Server, Smartphone, TriangleAlert } from 'lucide-react';
import { seeded, shuffle } from '@/lib/random';
import { Button, Card, cx } from '@/components/ui';
import type { SimProps } from './types';

const SEED = ['orbit', 'maple', 'canvas', 'drift', 'lemon', 'harbor'];

type Phase = 'wallet' | 'lost' | 'restoring' | 'restored';
type SendStage = 'idle' | 'signing' | 'verifying' | 'done';

export default function WalletNetwork({ onExplored }: SimProps) {
  const [ledger, setLedger] = useState({ alice: 0.5, bob: 0.2 });
  const [phase, setPhase] = useState<Phase>('wallet');
  const [stage, setStage] = useState<SendStage>('idle');
  const [showSeed, setShowSeed] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const timers = useRef<number[]>([]);
  const [shuffled] = useState(() => shuffle(SEED, seeded('wallet-demo')));

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const hasWallet = phase === 'wallet' || phase === 'restored';

  const send = () => {
    if (ledger.alice < 0.1 || stage === 'signing' || stage === 'verifying') return;
    setStage('signing');
    timers.current.push(
      window.setTimeout(() => setStage('verifying'), 700),
      window.setTimeout(() => {
        setLedger((l) => ({ alice: +(l.alice - 0.1).toFixed(2), bob: +(l.bob + 0.1).toFixed(2) }));
        setStage('done');
      }, 1600),
    );
  };

  const pick = (w: string) => {
    const next = [...picked, w];
    if (SEED[next.length - 1] !== w) {
      setError(true);
      setPicked([]);
      return;
    }
    setError(false);
    setPicked(next);
    if (next.length === SEED.length) {
      setPhase('restored');
      onExplored();
    }
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        {/* Wallet */}
        <Card className={cx('p-3', !hasWallet && 'opacity-60')}>
          <div className="flex items-center gap-2 text-sm font-bold">
            <Smartphone className="size-4 text-primary" /> Alice's wallet
          </div>
          {hasWallet ? (
            <>
              <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-warn-soft px-2 py-1.5 text-xs">
                <KeyRound className="size-3.5 text-warn" /> Holds: private keys
              </div>
              <div className="mt-2 text-xs text-muted">Balance (read from the blockchain)</div>
              <div className="text-xl font-bold">{ledger.alice} coins</div>
            </>
          ) : (
            <div className="mt-3 text-sm text-muted">{phase === 'lost' ? 'Phone lost. No keys on this side.' : 'Restoring…'}</div>
          )}
        </Card>
        {/* Ledger */}
        <Card className="p-3">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Database className="size-4 text-accent" /> Blockchain ledger
          </div>
          <table className="mt-2 w-full text-xs">
            <tbody>
              <tr>
                <td className="py-1 font-mono">alice…7f2</td>
                <td className="text-right font-semibold">{ledger.alice}</td>
              </tr>
              <tr>
                <td className="py-1 font-mono">bob…c91</td>
                <td className="text-right font-semibold">{ledger.bob}</td>
              </tr>
            </tbody>
          </table>
          <div className="mt-1 text-[0.65rem] text-muted">Copied on every node</div>
        </Card>
      </div>

      {/* Nodes */}
      <div className="mt-3 flex justify-between gap-2">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={cx(
              'transition-soft flex flex-1 items-center justify-center gap-1 rounded-lg p-2 text-xs font-semibold',
              stage === 'verifying' ? 'animate-pulse-soft bg-primary-soft text-primary' : stage === 'done' ? 'bg-good-soft text-good' : 'bg-surface-2 text-muted',
            )}
          >
            <Server className="size-3.5" /> Node {n} {stage === 'done' && '✓'}
          </div>
        ))}
      </div>

      <Card className="mt-3 p-4 text-[0.95rem]" role="status">
        {phase === 'wallet' && stage === 'idle' && 'A wallet does not contain coins. It holds keys. The balance it shows is read from the shared ledger. Try sending 0.1 coins to Bob.'}
        {stage === 'signing' && 'The wallet signs the transaction with Alice\'s private key…'}
        {stage === 'verifying' && 'Nodes check the signature against Alice\'s public key and confirm she has enough unspent coins…'}
        {stage === 'done' && phase === 'wallet' && 'Every node updated its copy of the ledger. Now imagine Alice loses her phone. What happens to her coins?'}
        {phase === 'lost' && 'The coins are still on the ledger, untouched. Only the keys were on the phone. With her seed phrase, Alice can recreate the keys on a new device.'}
        {phase === 'restoring' && 'Tap the seed words in the right order to restore the keys on a new phone.'}
        {phase === 'restored' && 'Keys restored from the seed phrase, so Alice controls the same coins again. Anyone else with those words could do exactly the same, which is why a seed phrase must stay secret and offline.'}
      </Card>

      {/* Actions */}
      <div className="mt-3 space-y-2">
        {hasWallet && (
          <Button block onClick={send} disabled={stage === 'signing' || stage === 'verifying' || ledger.alice < 0.1}>
            Send 0.1 coins to Bob
          </Button>
        )}
        {phase === 'wallet' && (
          <>
            <Button block variant="secondary" onClick={() => setShowSeed((s) => !s)}>
              {showSeed ? 'Hide' : 'Show'} demo seed phrase
            </Button>
            {showSeed && (
              <div className="rounded-xl border border-warn bg-warn-soft p-3">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-warn">
                  <TriangleAlert className="size-4" /> Demo only. Real phrases have 12 or 24 words and must never be shown or shared.
                </div>
                <ol className="grid grid-cols-3 gap-1.5 text-sm">
                  {SEED.map((w, i) => (
                    <li key={w} className="rounded-lg bg-surface px-2 py-1">
                      <span className="text-muted">{i + 1}.</span> {w}
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <Button block variant="danger" onClick={() => { setPhase('lost'); setShowSeed(false); setStage('idle'); }}>
              Lose the phone
            </Button>
          </>
        )}
        {phase === 'lost' && (
          <Button block onClick={() => { setPhase('restoring'); setPicked([]); }}>
            Restore on a new phone
          </Button>
        )}
        {phase === 'restoring' && (
          <Card className="p-3">
            <div className="mb-2 rounded-lg bg-warn-soft px-2 py-1.5 text-xs">
              <span className="font-semibold">Alice's paper backup:</span> {SEED.map((w, i) => `${i + 1}. ${w}`).join('  ')}
            </div>
            <div className="text-xs font-semibold text-muted">Enter the words ({picked.length}/{SEED.length})</div>
            <div className="mt-1 min-h-8 text-sm font-semibold">{picked.join(' ') || '…'}</div>
            {error && <div className="mt-1 text-xs font-semibold text-bad">Wrong order. The words must match the backup exactly, in order. Start again.</div>}
            <div className="mt-2 flex flex-wrap gap-2">
              {shuffled.map((w) => (
                <button
                  key={w}
                  type="button"
                  disabled={picked.includes(w)}
                  onClick={() => pick(w)}
                  className="min-h-10 rounded-full border border-border bg-surface-2 px-3 text-sm font-medium disabled:opacity-30"
                >
                  {w}
                </button>
              ))}
            </div>
          </Card>
        )}
        {phase === 'restored' && (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-good-soft p-3 text-sm font-semibold text-good">
            <CircleCheck className="size-5" /> Wallet restored
          </div>
        )}
      </div>
    </div>
  );
}
