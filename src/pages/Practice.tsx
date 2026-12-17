import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router';
import { CalendarCheck, CircleCheck, FlaskConical, Info, ListChecks } from 'lucide-react';
import type { SimId } from '@/types';
import { useStore } from '@/state/AppStore';
import { SIMS, getSim } from '@/sims/registry';
import type { SimProps } from '@/sims/types';
import { dayKey } from '@/lib/date';
import { XP } from '@/lib/gamification';
import { Page } from '@/components/layout';
import { Button, Card, LinkCard, SectionTitle, cx } from '@/components/ui';
import { SIM_ICONS } from '@/components/icons';
import NotFound from './NotFound';

const SIM_COMPONENTS: Record<SimId, React.LazyExoticComponent<(p: SimProps) => React.ReactNode>> = {
  'tx-journey': lazy(() => import('@/sims/TxJourney')),
  chain: lazy(() => import('@/sims/Chain')),
  mining: lazy(() => import('@/sims/Mining')),
  wallet: lazy(() => import('@/sims/WalletNetwork')),
  keys: lazy(() => import('@/sims/Keys')),
  consensus: lazy(() => import('@/sims/Consensus')),
};

const TAKEAWAYS: Record<SimId, string[]> = {
  'tx-journey': ['A transaction is created and signed on your device.', 'Nodes verify it, then it waits in the mempool.', 'Each block on top adds a confirmation and more finality.'],
  chain: ['Each block stores the previous block\'s hash.', 'Editing old data breaks every block after it.', 'Repairing the chain means redoing the work for every later block.'],
  mining: ['Mining is guessing nonces until the hash meets a target.', 'Each extra leading zero makes it about 16× harder.', 'Finding a hash is hard; checking one is instant.'],
  wallet: ['Wallets hold keys, not coins.', 'The ledger lives on every node, not on your phone.', 'A seed phrase restores your keys, for you or for anyone who has it.'],
  keys: ['Sign with the private key; verify with the public key.', 'Any change to a signed message breaks the signature.', 'Without the private key, signatures cannot be forged.'],
  consensus: ['PoW picks block producers by computing power.', 'PoS picks them by stake and punishes cheating with slashing.', 'Both make attacks expensive in different ways.'],
};

export function Practice() {
  const { state } = useStore();
  const dailyDone = !!state.daily.history[dayKey()];
  const simsDone = Object.keys(state.simsCompleted).length;
  return (
    <Page title="Practice">
      <Link to="/daily">
        <Card className="flex items-center gap-3 p-4">
          <div className={cx('grid size-11 shrink-0 place-items-center rounded-xl', dailyDone ? 'bg-good-soft text-good' : 'bg-warn-soft text-warn')}>
            {dailyDone ? <CircleCheck className="size-6" /> : <CalendarCheck className="size-6" />}
          </div>
          <div>
            <div className="font-semibold">Daily challenge</div>
            <div className="text-sm text-muted">{dailyDone ? 'Completed today. Come back tomorrow.' : '3 questions · streak + bonus XP'}</div>
          </div>
        </Card>
      </Link>

      <SectionTitle action={<span className="text-xs text-muted">{simsDone}/{SIMS.length} explored</span>}>Blockchain explorer</SectionTitle>
      <SimGrid />

      <SectionTitle>Quizzes</SectionTitle>
      <LinkCard to="/quizzes">
        <div className="flex items-center gap-3">
          <ListChecks className="size-5 text-primary" aria-hidden />
          <div>
            <div className="font-semibold">All quizzes</div>
            <div className="text-xs text-muted">15 path quizzes and 3 mixed-level quizzes</div>
          </div>
        </div>
      </LinkCard>
    </Page>
  );
}

function SimGrid() {
  const { state } = useStore();
  return (
    <div className="grid grid-cols-2 gap-3">
      {SIMS.map((s) => {
        const Icon = SIM_ICONS[s.icon];
        const done = !!state.simsCompleted[s.id];
        return (
          <Link key={s.id} to={`/sim/${s.id}`} className="card transition-soft relative p-4 active:scale-[0.98]">
            {done && <CircleCheck className="absolute right-3 top-3 size-5 text-good" aria-label="Explored" />}
            <div className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary">
              <Icon className="size-5" aria-hidden />
            </div>
            <div className="mt-2 font-semibold leading-tight">{s.title}</div>
            <div className="mt-0.5 text-xs text-muted">{s.blurb}</div>
          </Link>
        );
      })}
    </div>
  );
}

export function SimsList() {
  return (
    <Page title="Simulations" back>
      <div className="mb-4 flex gap-3 rounded-xl bg-surface-2 p-3 text-sm">
        <Info className="size-5 shrink-0 text-primary" aria-hidden />
        These are educational simulations running entirely on your phone. No real blockchain, wallet or coins are involved.
      </div>
      <SimGrid />
    </Page>
  );
}

export function SimPage() {
  const { id = '' } = useParams();
  const meta = getSim(id);
  const { state, completeSim } = useStore();
  if (!meta) return <NotFound />;
  const Sim = SIM_COMPONENTS[meta.id];
  const done = !!state.simsCompleted[meta.id];
  return (
    <Page title={meta.title} back>
      <div className="text-xs font-semibold uppercase tracking-wider text-primary">{meta.concept}</div>
      <p className="mt-1 text-[0.95rem] text-muted">{meta.blurb} Educational simulation only: nothing here touches a real network.</p>
      <div className="mt-4">
        <Suspense fallback={<div className="py-16 text-center text-sm text-muted">Loading simulation…</div>}>
          <Sim onExplored={() => completeSim(meta.id)} />
        </Suspense>
      </div>
      <Card className="mt-6 p-4">
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted">
          <FlaskConical className="size-4" /> What this shows
        </div>
        <ul className="space-y-1.5 text-sm">
          {TAKEAWAYS[meta.id].map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {t}
            </li>
          ))}
        </ul>
      </Card>
      <div className="mt-4">
        {done ? (
          <div className="flex items-center justify-center gap-2 rounded-xl bg-good-soft p-3 text-sm font-semibold text-good">
            <CircleCheck className="size-5" /> Explored
          </div>
        ) : (
          <Button block variant="secondary" onClick={() => completeSim(meta.id)}>
            Mark as explored · +{XP.simulation} XP
          </Button>
        )}
      </div>
    </Page>
  );
}
