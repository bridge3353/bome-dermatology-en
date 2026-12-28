'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { JournalCategory } from '@/types/clinic';
import { JOURNAL_FILTERS, formatDate, isPortraitCover } from './journalMeta';
import JournalMedia from './JournalMedia';

export type JournalCard = {
  slug: string;
  title: string;
  koreanTitle: string;
  category: JournalCategory;
  categoryLabel: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  heroImage: string;
  heroVideo?: string;
  reviewedBy: string;
};

/** Category filter and an uneven two-column reading list; every entry stays a plain link. */
export default function JournalIndex({ articles }: { articles: JournalCard[] }) {
  const [filter, setFilter] = useState<JournalCategory | 'all'>('all');
  const visible = useMemo(
    () =>
      (filter === 'all' ? articles : articles.filter((a) => a.category === filter))
        .slice()
        .sort((x, y) => y.publishedAt.localeCompare(x.publishedAt)),
    [articles, filter],
  );

  return (
    <div>
      <div role="group" aria-label="Filter journal by category" className="flex flex-wrap gap-2">
        {JOURNAL_FILTERS.map((f) => {
          const on = f.id === filter;
          const count = f.id === 'all' ? articles.length : articles.filter((a) => a.category === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f.id)}
              className={`shrink-0 rounded-[2px] px-4 py-2.5 text-[15px] font-medium transition-colors duration-200 ease-quiet ${
                on ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-[#e1d8cd]'
              }`}
            >
              {f.label}
              <span className={`ml-2 tabular ${on ? 'text-bg/70' : 'text-muted'}`}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? 'entry' : 'entries'}
      </p>

      {visible.length === 0 ? (
        <p className="mt-16 text-body text-muted">No entries in this category yet. The next sync will add them here.</p>
      ) : (
        <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2 md:gap-y-24">
          {visible.map((a, i) => (
            <li key={a.slug} className={i % 2 === 1 ? 'md:mt-32' : ''}>
              <article>
                <Link href={`/journal/${a.slug}/`} className="group block">
                  <JournalMedia
                    heroImage={a.heroImage}
                    heroVideo={a.heroVideo}
                    className={`w-full object-cover ${isPortraitCover(a) ? 'aspect-[4/5]' : i % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
                  />
                  <p className="mt-6 text-label text-muted">
                    {a.category === 'doctor-column' ? <span className="font-serif italic text-bronze">Doctor&apos;s Column · </span> : `${a.categoryLabel} · `}
                    {formatDate(a.publishedAt)} · {a.readTime}
                  </p>
                  <h2 className="mt-3 max-w-[26ch] text-h3 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {a.title}
                  </h2>
                  <p lang="ko" className="mt-2 text-small text-muted">
                    {a.koreanTitle}
                  </p>
                  <p className="mt-4 max-w-prose text-body text-muted">{a.excerpt}</p>
                  <p className="mt-4 text-label font-medium text-ink">{a.reviewedBy}</p>
                </Link>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
