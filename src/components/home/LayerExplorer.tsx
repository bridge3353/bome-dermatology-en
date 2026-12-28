'use client';

import Link from 'next/link';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { withBasePath } from '@/lib/assetPath';
import { SKIN_LAYERS, type SkinLayerId } from './layers';

export type LayerDevice = { slug: string; name: string; image: string; shortTagline: string; modality?: string; isNew?: boolean };

type Props = { deviceMap: Record<SkinLayerId, LayerDevice[]> };

/** Tissue bands drawn to rough relative thickness; the active band fills in bronze. */
const BANDS: { id: Exclude<SkinLayerId, 'mapping'>; label: string; flex: number }[] = [
  { id: 'epidermis', label: 'Epidermis', flex: 1 },
  { id: 'dermis', label: 'Dermis', flex: 3 },
  { id: 'smas', label: 'Fat and SMAS', flex: 3 },
  { id: 'muscle', label: 'Muscle', flex: 3.2 },
];

/**
 * The page's one live tool: choose a depth of the face and see what it holds, why it matters,
 * and which of BOMÉ's devices are calibrated for it. A real tablist with arrow-key support;
 * without script every panel's content is still in the DOM for the first layer.
 */
export default function LayerExplorer({ deviceMap }: Props) {
  const [active, setActive] = useState<SkinLayerId>('mapping');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const layer = SKIN_LAYERS.find((l) => l.id === active) ?? SKIN_LAYERS[0];
  const devices = deviceMap[active] ?? [];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = SKIN_LAYERS.length - 1;
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setActive(SKIN_LAYERS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-6">
      <div
        role="tablist"
        aria-label="Depth of the face"
        aria-orientation="vertical"
        className="flex flex-wrap gap-2 md:col-span-3 md:flex-col md:gap-1"
      >
        {SKIN_LAYERS.map((l, i) => {
          const selected = l.id === active;
          return (
            <button
              key={l.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${baseId}-tab-${l.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(l.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={`shrink-0 rounded-[2px] px-4 py-3 text-left transition-colors duration-200 ease-quiet md:px-5 md:py-4 ${
                selected ? 'bg-ink text-bg' : 'bg-transparent text-ink hover:bg-surface'
              }`}
            >
              <span className="block whitespace-nowrap text-[15px] font-medium">{l.label}</span>
              <span className={`mt-1 hidden text-label md:block ${selected ? 'text-bg/75' : 'text-muted'}`}>
                {l.question}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cross-section: a data graphic, not decoration. */}
      <figure className="md:col-span-3" aria-hidden>
        <div className="relative flex h-[19rem] flex-col gap-[3px] overflow-hidden md:h-[26rem]">
          {BANDS.map((b) => {
            const on = active === b.id;
            const scanning = active === 'mapping';
            return (
              <div
                key={b.id}
                style={{ flex: b.flex }}
                className={`flex items-end px-4 pb-2 transition-colors duration-500 ease-quiet ${
                  on ? 'bg-bronze text-porcelain' : scanning && b.id === 'epidermis' ? 'bg-bronze text-porcelain' : 'bg-surface text-muted'
                }`}
              >
                <span className="text-label font-medium">{b.label}</span>
              </div>
            );
          })}
        </div>
        <figcaption className="mt-3 text-label text-muted">Typical facial depths, not to scale for every face.</figcaption>
      </figure>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        aria-live="polite"
        className="md:col-span-6 md:pl-6"
      >
        <h3 className="text-h3">{layer.target}</h3>
        <p className="tabular mt-2 text-small font-medium text-muted">Target depth: {layer.depth}</p>
        <p className="mt-5 max-w-prose text-body text-muted">{layer.rationale}</p>

        {devices.length > 0 ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-12 sm:items-start">
            {devices.length > 1 ? (
              <p className="tabular text-small text-muted sm:col-span-12">
                {devices.length} treatments planned around this depth
              </p>
            ) : null}
            <ul
              className={`grid ${
                devices.length === 1
                  ? 'grid-cols-1 gap-4 sm:col-span-5'
                  : `gap-x-4 sm:col-span-12 ${
                      devices.length > 4 ? 'grid-cols-3 gap-y-5 lg:grid-cols-4' : 'grid-cols-2 gap-y-4 sm:grid-cols-4'
                    }`
              }`}
            >
              {devices.map((d) => (
                <li key={d.slug}>
                  <Link href={`/treatments/${d.slug}/`} className="group block">
                    <div className="studio-stage">
                      <img
                        src={withBasePath(d.image)}
                        alt={`${d.name}${d.modality ? `, ${d.modality.toLowerCase()}` : ' device'}`}
                        loading="lazy"
                        decoding="async"
                        className="group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-3 line-clamp-2 text-[15px] font-medium leading-snug text-ink group-hover:underline">{d.name}</p>
                    {d.isNew || d.modality ? (
                      <p className="mt-0.5 font-serif text-label italic leading-snug text-bronze">{d.isNew ? 'New' : d.modality}</p>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
            {devices.length === 1 ? (
              <dl className="flex flex-col gap-5 pt-1 sm:col-span-7">
                <div>
                  <dt className="text-small font-medium text-ink">Surface geometry</dt>
                  <dd className="mt-1 text-small text-muted">Maps cheek projection, jawline slope and side-to-side asymmetry.</dd>
                </div>
                <div>
                  <dt className="text-small font-medium text-ink">Pigment vs. vascular view</dt>
                  <dd className="mt-1 text-small text-muted">Separates melanin depth from diffuse redness before choosing light filters.</dd>
                </div>
                <div>
                  <dt className="text-small font-medium text-ink">Serial follow-up</dt>
                  <dd className="mt-1 text-small text-muted">Standardized pose registration compares recovery across visits.</dd>
                </div>
              </dl>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
