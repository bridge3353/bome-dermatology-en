'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import type { TreatmentCategory, TreatmentModality } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';

export type CatalogueDevice = {
  slug: string;
  name: string;
  koreanName: string;
  manufacturer: string;
  category: TreatmentCategory;
  modality?: TreatmentModality;
  isNew?: boolean;
  shortTagline: string;
  image: string;
  sessionTime: string;
  downtime: string;
};

const FILTERS: ('All' | TreatmentCategory)[] = [
  'All',
  'Lifting & Contour',
  'Skin Quality & Tone',
  'Regenerative & Stem Cell',
  'Diagnostics & Recovery',
];

const OFFSETS = ['', 'lg:mt-10', 'lg:mt-4', '', 'lg:mt-8', 'lg:mt-2'];

export default function DeviceCatalogue({
  devices,
  headingLevel = 'h3',
}: {
  devices: CatalogueDevice[];
  headingLevel?: 'h2' | 'h3';
}) {
  const { ui, lPath, t } = useI18n();
  const dUi = ui.home.devices;
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');
  const visible = useMemo(
    () => (filter === 'All' ? devices : devices.filter((d) => d.category === filter)),
    [devices, filter],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: devices.length };
    devices.forEach((d) => (c[d.category] = (c[d.category] ?? 0) + 1));
    return c;
  }, [devices]);
  const Heading = headingLevel;

  const filterLabel = (f: (typeof FILTERS)[number]) =>
    f === 'All' ? ui.categories.all : ui.categories[f];

  return (
    <div>
      <div role="group" aria-label={dUi.filterAria} className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={`max-w-full rounded-[2px] px-4 py-2.5 text-start text-[15px] font-medium leading-snug transition-colors duration-200 ease-quiet ${
                on ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-[#e1d8cd]'
              }`}
            >
              {filterLabel(f)}
              <span className={`ms-2 tabular ${on ? 'text-bg/70' : 'text-muted'}`}>{counts[f] ?? 0}</span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length === 1 ? dUi.showingSingular : t(dUi.showingCount, { count: visible.length })}
      </p>

      <ul className="mt-12 grid grid-cols-2 gap-x-5 gap-y-14 md:mt-16 md:grid-cols-3 md:gap-x-8 lg:gap-y-20">
        {visible.map((d, i) => {
          const catLabel = ui.categories[d.category];
          const modLabel = d.modality ? ui.modalities[d.modality] : catLabel;
          return (
            <li key={d.slug} className={OFFSETS[i % OFFSETS.length]}>
              <Link href={lPath(`/treatments/${d.slug}/`)} className="specimen group block">
                <div className="studio-stage">
                  <img
                    src={withBasePath(d.image)}
                    alt={`${d.name} — ${d.manufacturer}`}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <Heading className="mt-5 font-serif text-[clamp(1.35rem,1.1rem+0.8vw,1.85rem)] leading-tight text-ink group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {d.name}
                </Heading>
                <p className="mt-1 text-label text-muted">
                  {d.manufacturer} · {modLabel}
                  {d.isNew ? <span className="font-serif italic text-bronze"> · {ui.nav.newlyIntroduced}</span> : null}
                </p>
                <p className="mt-3 hidden max-w-[36ch] text-[15px] leading-relaxed text-muted sm:block">
                  {d.shortTagline}
                </p>
                <p className="mt-3 flex items-center justify-between gap-3 text-label text-muted transition-colors duration-300 ease-quiet group-hover:text-ink">
                  <span className="truncate">{d.sessionTime}</span>
                  <span aria-hidden className="link-quiet hidden shrink-0 text-ink sm:inline">
                    {dUi.viewProtocol}
                  </span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
