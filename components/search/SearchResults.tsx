'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { GlobalSearch } from './GlobalSearch';
import { searchContent, type SearchKind } from '@/lib/search';

const kindLabel: Record<SearchKind | 'all', string> = {
  all: 'All',
  subject: 'Subjects',
  topic: 'Topics',
  literature: 'Literature',
  paper: 'Past papers',
  'oral-video': 'Oral videos',
  page: 'Pages',
};

export function SearchResults() {
  const params = useSearchParams();
  const q = (params.get('q') ?? '').trim();
  const [kind, setKind] = useState<SearchKind | 'all'>('all');
  const results = useMemo(() => searchContent(q, { limit: 50, kinds: kind === 'all' ? undefined : [kind] }), [q, kind]);

  return (
    <div>
      <section className="hero-wash relative overflow-hidden rounded-[2rem] border border-line p-6 sm:p-8">
        <div className="aurora" aria-hidden="true" />
        <div className="relative max-w-3xl">
          <p className="eyebrow">Search</p>
          <h1 className="display-lg mt-2">Find what you need</h1>
          <p className="prose-angel mt-3 max-w-2xl">
            Search subjects, topics, literature, past papers, oral exam videos, and study pages.
          </p>
          <div className="mt-4 max-w-xl">
            <GlobalSearch autoFocus />
          </div>
        </div>
      </section>

      <section className="surface mt-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold">
            {q ? `Results for “${q}”` : 'Start typing to search'}
          </h2>
          {q && <span className="chip">{results.length} result{results.length === 1 ? '' : 's'}</span>}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(kindLabel) as Array<SearchKind | 'all'>).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`chip ${kind === k ? 'chip-leaf' : ''}`}
            >
              {kindLabel[k]}
            </button>
          ))}
        </div>

        {!q ? (
          <p className="mt-3 text-[0.88rem] text-muted">Try “orals”, “comprehension”, “poetry”, “2023 paper”, or “stress”.</p>
        ) : results.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-line bg-elev p-5 text-sm text-muted">
            No results found. Try a different keyword, subject name, year, or test number.
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            {results.map((r) => (
              <Link key={r.id} href={r.href} className="block rounded-2xl border border-line bg-elev p-4 transition-colors hover:border-rose">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-ink">{r.title}</p>
                    <p className="mt-1 text-[0.82rem] leading-relaxed text-muted">{r.description}</p>
                  </div>
                  <span className="chip shrink-0"><Icon name="search" size={12} />{r.meta ?? kindLabel[r.kind] ?? r.kind}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
