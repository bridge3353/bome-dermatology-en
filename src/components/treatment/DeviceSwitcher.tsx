'use client';

import Link from 'next/link';

type Item = { slug: string; name: string; category?: string };

/** In-category modality switcher inside page margins, keeping focus and wrapping without clipping. */
export default function DeviceSwitcher({
  items,
  current,
  currentCategory,
}: {
  items: Item[];
  current: string;
  currentCategory?: string;
}) {
  const visible = currentCategory ? items.filter((it) => it.category === currentCategory) : items;

  return (
    <nav aria-label={currentCategory ? `${currentCategory} treatments` : 'All devices'} className="bg-bg pt-3">
      <ul className="page-x mx-auto flex max-w-page flex-wrap items-center gap-1.5">
        {visible.map((it) => {
          const on = it.slug === current;
          return (
            <li key={it.slug}>
              <Link
                href={`/treatments/${it.slug}/`}
                aria-current={on ? 'page' : undefined}
                className={`block rounded-[2px] px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 ease-quiet ${
                  on ? 'bg-ink text-bg' : 'text-muted hover:bg-surface hover:text-ink'
                }`}
              >
                {it.name}
              </Link>
            </li>
          );
        })}
        <li>
          <Link
            href="/treatments/"
            className="link-quiet block px-3 py-2 text-[14px] font-medium text-muted hover:text-ink"
          >
            All {items.length} treatments
          </Link>
        </li>
      </ul>
    </nav>
  );
}
