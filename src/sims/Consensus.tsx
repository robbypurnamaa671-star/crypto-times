import { useState } from 'react';
import { Gavel, Zap } from 'lucide-react';
import { Button, Card, Segmented, cx } from '@/components/ui';
import type { SimProps } from './types';

interface Actor {
  name: string;
  weight: number; // hash power share (PoW) or stake (PoS)
  wins: number;
  color: string;
}

const POW: Actor[] = [
  { name: 'Miner A', weight: 40, wins: 0, color: '#4f5ff0' },
  { name: 'Miner B', weight: 30, wins: 0, color: '#0d9488' },
  { name: 'Miner C', weight: 20, wins: 0, color: '#d97706' },
  { name: 'Miner D', weight: 10, wins: 0, color: '#db2777' },
];
const POS: Actor[] = [
  { name: 'Validator A', weight: 64, wins: 0, color: '#4f5ff0' },
  { name: 'Validator B', weight: 32, wins: 0, color: '#0d9488' },
  { name: 'Validator C', weight: 32, wins: 0, color: '#d97706' },
  { name: 'Validator D', weight: 32, wins: 0, color: '#db2777' },
];

function pickWeighted(actors: Actor[]): number {
  const total = actors.reduce((s, a) => s + a.weight, 0);
  let r = Math.random() * total;
  for (let i = 0; i < actors.length; i++) {
    r -= actors[i].weight;
    if (r < 0) return i;
  }
  return actors.length - 1;
}

const COMPARE = [
  ['Who adds blocks', 'Miners who solve a hash puzzle', 'Validators chosen by stake'],
  ['Main cost', 'Electricity and hardware', 'Capital locked as collateral'],
  ['Punishment for cheating', 'Wasted energy on rejected blocks', 'Slashing: losing part of the stake'],
  ['Energy use', 'High', 'Very low'],
  ['Attack needs', 'Majority of hash power', 'Very large share of staked coins'],
  ['Examples', 'Bitcoin, Litecoin', 'Ethereum (since 2022), Cardano'],
];

export default function Consensus({ onExplored }: SimProps) {
  const [mode, setMode] = useState<'pow' | 'pos'>('pow');
  const [pow, setPow] = useState(POW);
  const [pos, setPos] = useState(POS);
  const [last, setLast] = useState<string | null>(null);
  const [slashed, setSlashed] = useState(false);
  const [tried, setTried] = useState({ pow: false, pos: false });

  const actors = mode === 'pow' ? pow : pos;
  const setActors = mode === 'pow' ? setPow : setPos;
  const totalWeight = actors.reduce((s, a) => s + a.weight, 0);
  const totalWins = actors.reduce((s, a) => s + a.wins, 0);

  const run = (n: number) => {
    const next = actors.map((a) => ({ ...a }));
    let winner = 0;
    for (let i = 0; i < n; i++) {
      winner = pickWeighted(next);
      next[winner].wins++;
    }
    setActors(next);
    setLast(next[winner].name);
    const t = { ...tried, [mode]: true };
    setTried(t);
    if (t.pow && t.pos) onExplored();
  };

  const cheat = () => {
    // Validator D signs two conflicting blocks: provable misbehaviour.
    setPos((ps) => ps.map((p, i) => (i === 3 ? { ...p, weight: Math.max(0, p.weight - 16) } : p)));
    setSlashed(true);
  };

  return (
    <div>
      <Segmented
        label="Consensus mechanism"
        value={mode}
        onChange={(m) => {
          setMode(m);
          setLast(null);
        }}
        options={[
          { value: 'pow', label: 'Proof of Work' },
          { value: 'pos', label: 'Proof of Stake' },
        ]}
      />
      <p className="mt-3 text-sm text-muted">
        {mode === 'pow'
          ? 'Each miner\'s chance of finding the next block equals its share of total hash power. More machines, more lottery tickets.'
          : 'The protocol picks the next block proposer at random, weighted by stake. Here A has 64 coins staked; the others have 32.'}
      </p>

      <Card className="mt-3 p-4">
        <ul className="space-y-3">
          {actors.map((a) => (
            <li key={a.name}>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-semibold">
                  <span className="size-3 rounded-full" style={{ background: a.color }} />
                  {a.name}
                </span>
                <span className="text-muted">
                  {mode === 'pow' ? `${Math.round((a.weight / totalWeight) * 100)}% hash power` : `${a.weight} staked (${Math.round((a.weight / totalWeight) * 100)}%)`}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${totalWins ? (a.wins / totalWins) * 100 : 0}%`, background: a.color }} />
                </div>
                <span className="w-16 text-right text-xs font-semibold">
                  {a.wins} block{a.wins === 1 ? '' : 's'}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {last && (
          <div className="mt-3 rounded-lg bg-surface-2 p-2 text-center text-sm" role="status">
            Latest block produced by <span className="font-bold">{last}</span>
            {totalWins >= 20 && ' · Over many blocks, wins track each share.'}
          </div>
        )}
      </Card>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <Button onClick={() => run(1)}>
          <Zap className="size-4" /> Next block
        </Button>
        <Button variant="secondary" onClick={() => run(20)}>
          Run 20 blocks
        </Button>
      </div>
      {mode === 'pos' && (
        <div className="mt-2">
          <Button block variant="danger" disabled={slashed} onClick={cheat}>
            <Gavel className="size-4" /> Validator D double-signs
          </Button>
          {slashed && (
            <p className="animate-fade-up mt-2 rounded-xl bg-bad-soft p-3 text-sm" role="status">
              <strong>Slashed.</strong> Validator D signed two conflicting blocks. The protocol proved it and destroyed part of its stake (32 → 16 in this demo), lowering
              its future chances and costing it real value. On Ethereum, slashed validators are also removed from the validator set.
            </p>
          )}
        </div>
      )}

      <Card className="mt-4 overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface-2">
            <tr>
              <th className="p-2" />
              <th className={cx('p-2', mode === 'pow' && 'text-primary')}>Proof of Work</th>
              <th className={cx('p-2', mode === 'pos' && 'text-primary')}>Proof of Stake</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {COMPARE.map(([k, a, b]) => (
              <tr key={k}>
                <th className="p-2 font-semibold text-muted">{k}</th>
                <td className="p-2">{a}</td>
                <td className="p-2">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
