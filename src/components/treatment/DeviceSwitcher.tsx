'use client';

import Link from 'next/link';
import { useI18n } from '@/i18n/I18nProvider';
import type { TreatmentCategory } from '@/types/clinic';

type Item = { slug: string; name: string; category?: TreatmentCategory };

/** In-category modality switcher inside page margins, keeping focus and wrapping without clipping. */
export default function DeviceSwitcher({
  items,
  current,
  currentCategory,
}: {
  items: Item[];
  current: string;
  currentCategory?: TreatmentCategory;
}) {
  const { ui, lPath, t } = useI18n();
  const visible = currentCategory ? items.filter((it) => it.category === currentCategory) : items;
  const catLabel = currentCategory ? ui.categories[currentCategory] : undefined;

  return (
    <nav aria-label={catLabel ?? ui.treatmentDetail.breadcrumbRoot} className="bg-bg pt-3">
      <ul className="page-x mx-auto flex max-w-page flex-wrap items-center gap-1.5">
        {visible.map((it) => {
          const on = it.slug === current;
          return (
            <li key={it.slug}>
              <Link
                href={lPath(`/treatments/${it.slug}/`)}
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
            href={lPath('/treatments/')}
            className="link-quiet block px-3 py-2 text-[14px] font-medium text-muted hover:text-ink"
          >
            {t(ui.treatmentDetail.allDevicesLabel, { count: items.length })}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
