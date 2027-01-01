'use client';

import Link from 'next/link';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { withBasePath } from '@/lib/assetPath';
import type { LocalizedSkinLayerText } from '@/i18n/types';
import { SKIN_LAYERS, type SkinLayerId } from './layers';

export type LayerDevice = {
  slug: string;
  name: string;
  image: string;
  shortTagline: string;
  modality?: string;
  isNew?: boolean;
};

type Props = {
  deviceMap: Record<SkinLayerId, LayerDevice[]>;
  layers?: LocalizedSkinLayerText[];
};

const BAND_CONFIG: { id: Exclude<SkinLayerId, 'mapping'>; flex: number }[] = [
  { id: 'epidermis', flex: 1 },
  { id: 'dermis', flex: 3 },
  { id: 'smas', flex: 3 },
  { id: 'muscle', flex: 3.2 },
];

export default function LayerExplorer({ deviceMap, layers: customLayers }: Props) {
  const { ui, lPath, t } = useI18n();
  const de = ui.home.depthExplorer;
  const activeLayers = customLayers && customLayers.length > 0 ? customLayers : SKIN_LAYERS;

  const [active, setActive] = useState<SkinLayerId>('mapping');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const layer = activeLayers.find((l) => l.id === active) ?? activeLayers[0];
  const devices = deviceMap[active] ?? [];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = activeLayers.length - 1;
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = index === last ? 0 : index + 1;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = index === 0 ? last : index - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setActive(activeLayers[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-6">
      <div
        role="tablist"
        aria-label={de.tablistAria}
        aria-orientation="vertical"
        className="flex flex-wrap gap-2 md:col-span-3 md:flex-col md:gap-1"
      >
        {activeLayers.map((l, i) => {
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
              className={`shrink-0 rounded-[2px] px-4 py-3 text-start transition-colors duration-200 ease-quiet md:px-5 md:py-4 ${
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

      {/* Cross-section */}
      <figure className="md:col-span-3" aria-hidden>
        <div className="relative flex h-[19rem] flex-col gap-[3px] overflow-hidden md:h-[26rem]">
          {BAND_CONFIG.map((b) => {
            const on = active === b.id;
            const scanning = active === 'mapping';
            return (
              <div
                key={b.id}
                style={{ flex: b.flex }}
                className={`flex items-end px-4 pb-2 transition-colors duration-500 ease-quiet ${
                  on
                    ? 'bg-bronze text-porcelain'
                    : scanning && b.id === 'epidermis'
                      ? 'bg-bronze text-porcelain'
                      : 'bg-surface text-muted'
                }`}
              >
                <span className="text-label font-medium">{de.bands[b.id]}</span>
              </div>
            );
          })}
        </div>
        <figcaption className="mt-3 text-label text-muted">{de.scaleCaption}</figcaption>
      </figure>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        aria-live="polite"
        className="md:col-span-6 md:ps-6"
      >
        <h3 className="text-h3">{layer.target}</h3>
        <p className="tabular mt-2 text-small font-medium text-muted">
          {de.targetDepthPrefix} {layer.depth}
        </p>
        <p className="mt-5 max-w-prose text-body text-muted">{layer.rationale}</p>

        {devices.length > 0 ? (
          <div className="mt-9 grid gap-6 sm:grid-cols-12 sm:items-start">
            {devices.length > 1 ? (
              <p className="tabular text-small text-muted sm:col-span-12">
                {t(de.countLabel, { count: devices.length })}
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
              {devices.map((d) => {
                const localizedModality =
                  d.modality && d.modality in ui.modalities
                    ? ui.modalities[d.modality as keyof typeof ui.modalities]
                    : d.modality;
                return (
                  <li key={d.slug}>
                    <Link href={lPath(`/treatments/${d.slug}/`)} className="group block">
                      <div className="studio-stage">
                        <img
                          src={withBasePath(d.image)}
                          alt={d.name}
                          loading="lazy"
                          decoding="async"
                          className="group-hover:scale-[1.04]"
                        />
                      </div>
                      <p className="mt-3 line-clamp-2 text-[15px] font-medium leading-snug text-ink group-hover:underline">
                        {d.name}
                      </p>
                      {d.isNew || localizedModality ? (
                        <p className="mt-0.5 font-serif text-label italic leading-snug text-bronze">
                          {d.isNew ? ui.nav.newNote : localizedModality}
                        </p>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {devices.length === 1 ? (
              <dl className="flex flex-col gap-5 pt-1 sm:col-span-7">
                {de.mappingFacts.map((mf) => (
                  <div key={mf.label}>
                    <dt className="text-small font-medium text-ink">{mf.label}</dt>
                    <dd className="mt-1 text-small text-muted">{mf.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
