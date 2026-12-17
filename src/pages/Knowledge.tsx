import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { ChevronDown, CircleCheck, TriangleAlert } from 'lucide-react';
import { useStore } from '@/state/AppStore';
import { history, innovations, knowledgeSections, mistakes, myths, scams, speculationVsResearch } from '@/content';
import { Page } from '@/components/layout';
import { Card, Disclaimer, cx } from '@/components/ui';
import { KNOWLEDGE_ICONS } from '@/components/icons';
import NotFound from './NotFound';

export function KnowledgeHub() {
  const { state } = useStore();
  return (
    <Page title="Knowledge & Myth Busters" back>
      <p className="mb-4 text-[0.95rem] text-muted">Short, factual reads that clear up confusion and help you think critically about crypto.</p>
      <div className="space-y-3">
        {knowledgeSections.map((s) => {
          const Icon = KNOWLEDGE_ICONS[s.icon];
          return (
            <Link key={s.id} to={`/knowledge/${s.id}`} className="card transition-soft flex items-center gap-3 p-4 active:scale-[0.99]">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary">
                <Icon className="size-5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-muted">{s.blurb}</div>
              </div>
              {s.id === 'myths' && (
                <span className="text-xs font-semibold text-muted">
                  {state.mythsRead.length}/{myths.length}
                </span>
              )}
            </Link>
          );
        })}
      </div>
      <Disclaimer className="mt-8" />
    </Page>
  );
}

function Myths() {
  const { state, markMythRead } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      {myths.map((m) => {
        const isOpen = open === m.id;
        const read = state.mythsRead.includes(m.id);
        return (
          <Card key={m.id} className="overflow-hidden">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                setOpen(isOpen ? null : m.id);
                markMythRead(m.id);
              }}
              className="flex w-full items-start gap-3 p-4 text-left"
            >
              <span className={cx('mt-0.5 rounded-md px-1.5 py-0.5 text-[0.65rem] font-bold uppercase', read ? 'bg-good-soft text-good' : 'bg-bad-soft text-bad')}>
                {read ? 'Busted' : 'Myth'}
              </span>
              <span className="flex-1 font-semibold">{m.myth}</span>
              <ChevronDown className={cx('transition-soft size-5 shrink-0 text-muted', isOpen && 'rotate-180')} aria-hidden />
            </button>
            {isOpen && (
              <div className="animate-fade-up border-t border-border bg-surface-2 p-4">
                <div className="flex gap-2 font-semibold text-good">
                  <CircleCheck className="mt-0.5 size-4 shrink-0" /> {m.reality}
                </div>
                <p className="mt-2 text-sm">{m.detail}</p>
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}

function History() {
  return (
    <ol className="relative ml-3 border-l-2 border-border">
      {history.map((e) => (
        <li key={e.title} className="relative mb-5 ml-5">
          <span className="absolute -left-[27px] top-1 size-3 rounded-full bg-primary ring-4 ring-bg" />
          <div className="text-xs font-bold uppercase tracking-wider text-primary">{e.date}</div>
          <div className="font-semibold">{e.title}</div>
          <p className="text-sm text-muted">{e.text}</p>
        </li>
      ))}
    </ol>
  );
}

function CardList({ items, warn }: { items: { title: string; text: string; points?: string[] }[]; warn?: boolean }) {
  return (
    <div className="space-y-3">
      {items.map((c, i) => (
        <Card key={c.title} className="lazy-row p-4">
          <div className="flex gap-3">
            <span className={cx('grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold', warn ? 'bg-warn-soft text-warn' : 'bg-primary-soft text-primary')}>{i + 1}</span>
            <div>
              <div className="font-semibold">{c.title}</div>
              <p className="mt-1 text-sm text-muted">{c.text}</p>
              {c.points && (
                <div className="mt-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-bad">Red flags</div>
                  <ul className="mt-1 space-y-1 text-sm">
                    {c.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <TriangleAlert className="mt-0.5 size-3.5 shrink-0 text-bad" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function Research() {
  const r = speculationVsResearch;
  return (
    <div>
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-2 text-xs">
            <tr>
              <th className="p-2" />
              <th className="p-2 text-warn">Speculation</th>
              <th className="p-2 text-accent">Fundamental research</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {r.rows.map((row) => (
              <tr key={row.aspect}>
                <th className="p-2 align-top text-xs font-semibold text-muted">{row.aspect}</th>
                <td className="p-2 align-top">{row.speculation}</td>
                <td className="p-2 align-top">{row.research}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <h2 className="mb-2 mt-6 px-1 text-[0.8rem] font-semibold uppercase tracking-wider text-muted">Research checklist</h2>
      <Card className="p-4">
        <ol className="space-y-2 text-[0.95rem]">
          {r.checklist.map((c, i) => (
            <li key={c} className="flex gap-3">
              <span className="font-bold text-primary">{i + 1}.</span>
              {c}
            </li>
          ))}
        </ol>
      </Card>
      <p className="mt-4 rounded-xl bg-warn-soft p-3 text-sm">{r.note}</p>
    </div>
  );
}

export function KnowledgeSection() {
  const { section = '' } = useParams();
  const meta = knowledgeSections.find((s) => s.id === section);
  if (!meta) return <NotFound />;
  return (
    <Page title={meta.title} back>
      <p className="mb-4 text-[0.95rem] text-muted">{meta.blurb}</p>
      {section === 'myths' && <Myths />}
      {section === 'history' && <History />}
      {section === 'innovations' && <CardList items={innovations} />}
      {section === 'mistakes' && <CardList items={mistakes} warn />}
      {section === 'scams' && <CardList items={scams} warn />}
      {section === 'research' && <Research />}
      <Disclaimer className="mt-8" />
    </Page>
  );
}
