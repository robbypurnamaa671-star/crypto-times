import { useDeferredValue, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router';
import { BookA, Lightbulb, Search, Star, X } from 'lucide-react';
import type { TermCategory } from '@/types';
import { useStore } from '@/state/AppStore';
import { allLessons, getTerm, glossary } from '@/content';
import { Page } from '@/components/layout';
import { Card, Chip, EmptyState, SectionTitle, cx } from '@/components/ui';
import NotFound from './NotFound';

const CATEGORIES: TermCategory[] = ['Basics', 'Bitcoin', 'Ethereum', 'Security', 'DeFi', 'Markets', 'Tokens & NFTs', 'Technology'];

function normalize(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

export function Dictionary() {
  const { state } = useStore();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<TermCategory | 'All' | 'Favorites'>('All');
  const q = normalize(useDeferredValue(query));

  const results = useMemo(() => {
    const list = glossary.filter((t) => (cat === 'All' ? true : cat === 'Favorites' ? !!state.favoriteTerms[t.id] : t.category === cat));
    if (!q) return list;
    const scored = list
      .map((t) => {
        const name = normalize(t.term);
        const aka = (t.aka ?? []).map(normalize).join(' ');
        let score = 0;
        if (name === q) score = 100;
        else if (name.startsWith(q)) score = 80;
        else if (name.includes(q) || aka.includes(q)) score = 60;
        else if (normalize(t.short).includes(q)) score = 30;
        else if (normalize(t.detail).includes(q)) score = 10;
        return { t, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);
    return scored.map((x) => x.t);
  }, [q, cat, state.favoriteTerms]);

  return (
    <Page title="Crypto Dictionary">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${glossary.length} terms`}
          aria-label="Search terms"
          className="h-12 w-full rounded-xl border border-border bg-surface pl-10 pr-10 text-[1rem] outline-none focus:border-primary"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center text-muted">
            <X className="size-5" />
          </button>
        )}
      </div>
      <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
        {(['All', 'Favorites', ...CATEGORIES] as const).map((c) => (
          <Chip key={c} active={cat === c} onClick={() => setCat(c)}>
            {c === 'Favorites' ? `★ Favorites (${Object.keys(state.favoriteTerms).length})` : c}
          </Chip>
        ))}
      </div>

      <div className="mt-3 text-xs text-muted">{results.length} terms</div>
      {results.length === 0 ? (
        <EmptyState
          icon={cat === 'Favorites' ? <Star className="size-6" /> : <BookA className="size-6" />}
          title={cat === 'Favorites' && !q ? 'No favorites yet' : 'No matching terms'}
          text={cat === 'Favorites' && !q ? 'Tap the star on any term to save it here.' : 'Try a shorter word or another category.'}
        />
      ) : (
        <ul className="card mt-2 divide-y divide-border overflow-hidden">
          {results.map((t) => (
            <li key={t.id} className="lazy-row">
              <Link to={`/term/${t.id}`} className="flex items-start gap-3 px-4 py-3 active:bg-surface-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 font-semibold">
                    {t.term}
                    {state.favoriteTerms[t.id] && <Star className="size-3.5 fill-streak text-streak" aria-label="Favorite" />}
                  </div>
                  <div className="line-clamp-2 text-sm text-muted">{t.short}</div>
                </div>
                <span className="mt-0.5 shrink-0 rounded-full bg-surface-2 px-2 py-0.5 text-[0.65rem] font-semibold text-muted">{t.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}

export function TermPage() {
  const { id = '' } = useParams();
  const term = getTerm(id);
  const { state, toggleFavoriteTerm } = useStore();
  if (!term) return <NotFound />;
  const fav = !!state.favoriteTerms[term.id];
  const lessons = allLessons.filter((l) => l.terms.includes(term.id)).slice(0, 4);

  return (
    <Page
      title="Dictionary"
      back
      action={
        <button
          type="button"
          onClick={() => toggleFavoriteTerm(term.id)}
          aria-pressed={fav}
          aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
          className="grid size-11 place-items-center rounded-full active:bg-surface-2"
        >
          <Star className={cx('size-5', fav ? 'fill-streak text-streak' : 'text-muted')} />
        </button>
      }
    >
      <div className="animate-fade-up">
        <span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-semibold text-primary">{term.category}</span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight">{term.term}</h1>
        {term.aka && <div className="mt-1 text-sm text-muted">Also called: {term.aka.join(', ')}</div>}
        <p className="mt-3 text-lg font-medium leading-snug">{term.short}</p>

        <SectionTitle>In more detail</SectionTitle>
        <p className="px-1 text-[1.02rem] leading-relaxed text-text/90">{term.detail}</p>

        <div className="mt-5 rounded-2xl border border-accent/40 bg-accent-soft p-4">
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
            <Lightbulb className="size-4" aria-hidden /> Example
          </div>
          <p className="text-[0.95rem]">{term.example}</p>
        </div>

        {term.related.length > 0 && (
          <>
            <SectionTitle>Related terms</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {term.related.map((rid) => {
                const r = getTerm(rid);
                return r ? (
                  <Link key={rid} to={`/term/${rid}`} replace className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium">
                    {r.term}
                  </Link>
                ) : null;
              })}
            </div>
          </>
        )}

        {lessons.length > 0 && (
          <>
            <SectionTitle>Learn it in a lesson</SectionTitle>
            <div className="space-y-2">
              {lessons.map((l) => (
                <Link key={l.id} to={`/lesson/${l.id}`}>
                  <Card className="mb-2 px-4 py-3 text-sm font-semibold">{l.title}</Card>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </Page>
  );
}
