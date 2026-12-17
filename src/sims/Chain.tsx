import { useMemo, useState } from 'react';
import { CircleCheck, CircleX, Hammer } from 'lucide-react';
import { sha256 } from '@/lib/sha256';
import { Button, Card, cx } from '@/components/ui';
import type { SimProps } from './types';

const DIFFICULTY = '000';
const GENESIS_PREV = '0'.repeat(64);

interface B {
  data: string;
  nonce: number;
}

const blockHash = (i: number, b: B, prev: string) => sha256(`${i}|${prev}|${b.data}|${b.nonce}`);

function mine(i: number, data: string, prev: string): number {
  for (let nonce = 0; nonce < 5_000_000; nonce++) if (blockHash(i, { data, nonce }, prev).startsWith(DIFFICULTY)) return nonce;
  return 0;
}

function initialChain(): B[] {
  const datas = ['Alice pays Bob 2', 'Bob pays Carol 1', 'Carol pays Dan 3', 'Dan pays Alice 1'];
  const out: B[] = [];
  let prev = GENESIS_PREV;
  datas.forEach((data, i) => {
    const nonce = mine(i + 1, data, prev);
    out.push({ data, nonce });
    prev = blockHash(i + 1, { data, nonce }, prev);
  });
  return out;
}

export default function Chain({ onExplored }: SimProps) {
  const [blocks, setBlocks] = useState<B[]>(initialChain);
  const [broke, setBroke] = useState(false);

  const computed = useMemo(() => {
    let prev = GENESIS_PREV;
    let chainOk = true;
    return blocks.map((b, i) => {
      const hash = blockHash(i + 1, b, prev);
      const ownOk = hash.startsWith(DIFFICULTY);
      chainOk = chainOk && ownOk;
      const row = { prev, hash, valid: ownOk && chainOk };
      prev = hash;
      return row;
    });
  }, [blocks]);
  const allValid = computed.every((c) => c.valid);

  const edit = (i: number, data: string) => {
    setBlocks((bs) => bs.map((b, j) => (j === i ? { ...b, data } : b)));
    setBroke(true);
  };
  const remine = (i: number) => {
    const nonce = mine(i + 1, blocks[i].data, computed[i].prev);
    const next = blocks.map((b, j) => (j === i ? { ...b, nonce } : b));
    setBlocks(next);
    // Explored once the learner has broken the chain and repaired all of it.
    let prev = GENESIS_PREV;
    const ok = next.every((b, j) => {
      const h = blockHash(j + 1, b, prev);
      prev = h;
      return h.startsWith(DIFFICULTY);
    });
    if (broke && ok) onExplored();
  };

  return (
    <div>
      <div className={cx('rounded-xl p-3 text-sm font-semibold', allValid ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad')} role="status">
        {allValid ? 'Chain valid: every hash starts with "000" and links to the block before it.' : 'Chain broken: re-mine the red blocks, in order, to repair it.'}
      </div>
      <div className="mt-3 space-y-3">
        {blocks.map((b, i) => {
          const c = computed[i];
          return (
            <Card key={i} className={cx('p-3', c.valid ? '' : 'border-bad')}>
              <div className="flex items-center justify-between">
                <div className="font-bold">Block #{i + 1}</div>
                {c.valid ? (
                  <span className="flex items-center gap-1 text-xs font-semibold text-good">
                    <CircleCheck className="size-4" /> valid
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-xs font-semibold text-bad">
                    <CircleX className="size-4" /> invalid
                  </span>
                )}
              </div>
              <label className="mt-2 block text-xs font-semibold text-muted" htmlFor={`blk-${i}`}>
                Data
              </label>
              <input
                id={`blk-${i}`}
                value={b.data}
                onChange={(e) => edit(i, e.target.value)}
                className="mt-1 h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm outline-none focus:border-primary"
              />
              <dl className="mt-2 grid grid-cols-[4.5rem_1fr] gap-x-2 gap-y-1 text-[0.7rem]">
                <dt className="text-muted">Nonce</dt>
                <dd className="hash">{b.nonce}</dd>
                <dt className="text-muted">Prev hash</dt>
                <dd className={cx('hash', i > 0 && !computed[i - 1].valid && 'text-bad')}>{c.prev.slice(0, 24)}…</dd>
                <dt className="text-muted">Hash</dt>
                <dd className={cx('hash font-semibold', c.valid ? 'text-good' : 'text-bad')}>{c.hash.slice(0, 24)}…</dd>
              </dl>
              {!c.hash.startsWith(DIFFICULTY) && (
                <Button variant="secondary" className="mt-2 w-full" onClick={() => remine(i)}>
                  <Hammer className="size-4" /> Re-mine this block
                </Button>
              )}
            </Card>
          );
        })}
      </div>
      <Button variant="ghost" className="mt-3 w-full" onClick={() => { setBlocks(initialChain()); setBroke(false); }}>
        Reset chain
      </Button>
    </div>
  );
}
