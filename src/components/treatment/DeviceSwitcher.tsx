'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

type Item = { slug: string; name: string };

/** Sub-navigation across all twelve device pages; the current one is centred in view on load. */
export default function DeviceSwitcher({ items, current }: { items: Item[]; current: string }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const active = list?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!list || !active) return;
    // Scroll only the strip, never the page.
    const a = active.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    list.scrollLeft += a.left - l.left - (l.width - a.width) / 2;
  }, [current]);

  return (
    <nav aria-label="All devices" className="sticky top-[var(--header-h)] z-30 bg-bg">
      <ul ref={listRef} className="no-scrollbar page-x mx-auto flex max-w-page gap-1 overflow-x-auto py-3">
        {items.map((it) => {
          const on = it.slug === current;
          return (
            <li key={it.slug} className="shrink-0">
              <Link
                href={`/treatments/${it.slug}/`}
                aria-current={on ? 'page' : undefined}
                className={`block whitespace-nowrap rounded-[2px] px-4 py-2.5 text-[14px] font-medium transition-colors duration-200 ease-quiet ${
                  on ? 'bg-ink text-bg' : 'text-muted hover:bg-surface hover:text-ink'
                }`}
              >
                {it.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
