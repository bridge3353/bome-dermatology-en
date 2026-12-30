'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatKrw } from '@/data/pricing';
import { useBooking } from '@/components/BookingProvider';
import type { InternationalFeeCategory, InternationalFeeItem, PricingCategoryId } from '@/types/clinic';

type FilterId = 'all' | PricingCategoryId;

function ItemLabel({ item }: { item: InternationalFeeItem }) {
  const target = item.treatmentSlug ? `/treatments/${item.treatmentSlug}/` : item.href;
  const newMark = item.isNew ? (
    <span className="ml-2 whitespace-nowrap font-serif text-label italic text-bronze">New</span>
  ) : null;

  if (target) {
    return (
      <>
        <Link href={target} className="link-quiet text-ink">
          {item.name}
        </Link>
        {newMark}
      </>
    );
  }
  return (
    <>
      <span className="text-ink">{item.name}</span>
      {newMark}
    </>
  );
}

export default function PricingDirectory({
  categories,
  totalCount,
}: {
  categories: InternationalFeeCategory[];
  totalCount: number;
}) {
  const [activeCategory, setActiveCategory] = useState<FilterId>('all');
  const [query, setQuery] = useState('');
  const booking = useBooking();

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => {
        if (!normalizedQuery) return cat;
        const items = cat.items.filter((item) =>
          `${item.name} ${item.unit} ${cat.title}`.toLowerCase().includes(normalizedQuery),
        );
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [categories, activeCategory, normalizedQuery]);

  const visibleCount = filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <div>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Filter fees by category" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`min-h-[2.75rem] rounded-[2px] px-4 text-small font-medium transition-colors duration-200 ease-quiet ${
              activeCategory === 'all' ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-[#dfd6ca]'
            }`}
          >
            All <span className="tabular ml-1 opacity-75">{totalCount}</span>
          </button>
          {categories.map((cat) => {
            const selected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveCategory(cat.id)}
                className={`min-h-[2.75rem] rounded-[2px] px-4 text-small font-medium transition-colors duration-200 ease-quiet ${
                  selected ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-[#dfd6ca]'
                }`}
              >
                {cat.title} <span className="tabular ml-1 opacity-75">{cat.items.length}</span>
              </button>
            );
          })}
        </div>

        <div className="w-full max-w-xs">
          <label htmlFor="pricing-search" className="block text-label font-medium text-muted">
            Search treatments
          </label>
          <input
            id="pricing-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Ultherapy, Rejuran, Laetigen"
            className="field-input mt-2"
          />
        </div>
      </div>

      <p className="tabular mt-6 text-small text-muted" aria-live="polite">
        Showing {visibleCount} of {totalCount} listed international fees (KRW, 10% VAT included).
      </p>

      {filteredCategories.length === 0 ? (
        <div className="mt-12 bg-surface p-8">
          <p className="text-lead text-ink">No treatments matched &ldquo;{query.trim()}&rdquo;.</p>
          <p className="mt-2 text-body text-muted">
            Try a shorter keyword or clear your search to view all {totalCount} standard international fees.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCategory('all');
            }}
            className="btn-ink mt-6"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="mt-14 flex flex-col gap-20">
          {filteredCategories.map((cat) => (
            <section key={cat.id} id={cat.id} aria-labelledby={`fee-cat-${cat.id}`}>
              <div className="grid gap-4 md:grid-cols-12 md:items-end">
                <h2 id={`fee-cat-${cat.id}`} className="text-h2 md:col-span-6">
                  {cat.title}
                </h2>
                <p className="max-w-[46ch] text-body text-muted md:col-span-6 md:justify-self-end md:text-right">
                  {cat.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-4 md:hidden">
                {cat.items.map((item) => (
                  <div key={item.id} className="bg-surface p-5">
                    <p className="text-body font-medium leading-snug">
                      <ItemLabel item={item} />
                    </p>
                    <p className="mt-1 text-small text-muted">{item.unit}</p>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <p className="tabular text-lead font-medium text-ink">{formatKrw(item.priceKrw)}</p>
                      <button
                        type="button"
                        onClick={() => booking.open(item.treatmentSlug)}
                        className="link-quiet min-h-[2.75rem] px-1 text-small font-medium text-ink"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 hidden md:block" role="region" aria-labelledby={`fee-cat-${cat.id}`} tabIndex={0}>
                <table data-ui="spec-table" className="w-full text-small">
                  <thead>
                    <tr className="text-label text-muted">
                      <th scope="col" className="w-[42%] font-medium">
                        Procedure
                      </th>
                      <th scope="col" className="w-[28%] font-medium">
                        Unit / Coverage
                      </th>
                      <th scope="col" className="w-[20%] text-right font-medium">
                        Fee (KRW, VAT incl.)
                      </th>
                      <th scope="col" className="w-[10%] pr-0 text-right font-medium">
                        Booking
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cat.items.map((item) => (
                      <tr key={item.id}>
                        <th scope="row" className="text-body font-medium">
                          <ItemLabel item={item} />
                        </th>
                        <td className="text-body text-muted">{item.unit}</td>
                        <td className="tabular text-right text-body font-medium text-ink">{formatKrw(item.priceKrw)}</td>
                        <td className="pr-0 text-right">
                          <button
                            type="button"
                            onClick={() => booking.open(item.treatmentSlug)}
                            className="link-quiet whitespace-nowrap text-small font-medium text-ink"
                          >
                            Inquire
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
