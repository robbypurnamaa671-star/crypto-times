import { useEffect, useRef, useState } from 'react';
import { Pause, Pickaxe } from 'lucide-react';
import { sha256 } from '@/lib/sha256';
import { Button, Card, Segmented, cx } from '@/components/ui';
import type { SimProps } from './types';

type Diff = '1' | '2' | '3' | '4' | '5';

interface Result {
  nonce: number;
  hash: string;
  attempts: number;
  ms: number;
}

/** Mines in time-sliced batches (~12 ms each) so the UI stays responsive on low-end phones. */
export default function Mining({ onExplored }: SimProps) {
  const [data, setData] = useState('Block 840000: Alice pays Bob 0.01');
  const [diff, setDiff] = useState<Diff>('3');
  const [running, setRunning] = useState(false);
  const [live, setLive] = useState({ nonce: 0, hash: sha256('Block 840000: Alice pays Bob 0.01|0') });
  const [result, setResult] = useState<Result | null>(null);
  const [history, setHistory] = useState<{ diff: number; attempts: number }[]>([]);
  const stop = useRef(false);

  useEffect(() => () => void (stop.current = true), []);

  const target = '0'.repeat(Number(diff));
  const expected = 16 ** Number(diff);

  const start = () => {
    stop.current = false;
    setRunning(true);
    setResult(null);
    let nonce = 0;
    const t0 = performance.now();
    const tick = () => {
      if (stop.current) {
        setRunning(false);
        return;
      }
      const budget = performance.now() + 12;
      let hash = '';
      do {
        hash = sha256(`${data}|${nonce}`);
        if (hash.startsWith(target)) {
          const res = { nonce, hash, attempts: nonce + 1, ms: performance.now() - t0 };
          setLive({ nonce, hash });
          setResult(res);
          setHistory((h) => [{ diff: Number(diff), attempts: res.attempts }, ...h].slice(0, 6));
          setRunning(false);
          onExplored();
          return;
        }
        nonce++;
      } while (performance.now() < budget);
      setLive({ nonce, hash });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  return (
    <div>
      <label className="text-xs font-semibold text-muted" htmlFor="mine-data">
        Block data
      </label>
      <input
        id="mine-data"
        value={data}
        disabled={running}
        onChange={(e) => {
          setData(e.target.value);
          setResult(null);
          setLive({ nonce: 0, hash: sha256(`${e.target.value}|0`) });
        }}
        className="mt-1 h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm outline-none focus:border-primary"
      />
      <div className="mt-4 text-xs font-semibold text-muted">Difficulty: hash must start with {diff} zero{diff === '1' ? '' : 's'}</div>
      <div className="mt-1">
        <Segmented label="Difficulty" value={diff} onChange={(d) => !running && (setDiff(d), setResult(null))} options={(['1', '2', '3', '4', '5'] as Diff[]).map((d) => ({ value: d, label: d }))} />
      </div>
      <p className="mt-2 text-xs text-muted">
        Each extra zero makes the puzzle about 16× harder: expect around {expected.toLocaleString()} attempts on average.
      </p>

      <Card className="mt-4 p-4">
        <div className="text-xs font-semibold text-muted">Nonce</div>
        <div className="hash text-2xl font-bold">{live.nonce.toLocaleString()}</div>
        <div className="mt-2 text-xs font-semibold text-muted">Hash</div>
        <div className={cx('hash text-xs', result ? 'text-good' : 'text-text')}>
          <span className={result ? 'font-bold' : ''}>{live.hash.slice(0, Number(diff))}</span>
          {live.hash.slice(Number(diff))}
        </div>
        {result && (
          <div className="animate-fade-up mt-3 rounded-xl bg-good-soft p-3 text-sm text-good" role="status">
            Block found after {result.attempts.toLocaleString()} attempts in {(result.ms / 1000).toFixed(2)} s (about{' '}
            {Math.round(result.attempts / Math.max(result.ms / 1000, 0.001)).toLocaleString()} hashes per second on this phone).
          </div>
        )}
      </Card>

      <div className="mt-4">
        {running ? (
          <Button block variant="secondary" onClick={() => (stop.current = true)}>
            <Pause className="size-4" /> Stop
          </Button>
        ) : (
          <Button block onClick={start}>
            <Pickaxe className="size-4" /> {result ? 'Mine again' : 'Start mining'}
          </Button>
        )}
      </div>

      {history.length > 0 && (
        <Card className="mt-4 p-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted">Your mining log</div>
          <ul className="mt-2 space-y-1 text-sm">
            {history.map((h, i) => (
              <li key={i} className="flex justify-between">
                <span>Difficulty {h.diff}</span>
                <span className="font-mono">{h.attempts.toLocaleString()} attempts</span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted">Notice the luck factor: attempts vary a lot even at the same difficulty. That is why mining works like a lottery.</p>
        </Card>
      )}
      <p className="mt-4 text-xs text-muted">
        For scale: the real Bitcoin network makes hundreds of quintillions of attempts per second, and its target requires far more than five leading zeros.
      </p>
    </div>
  );
}
