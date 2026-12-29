'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { TreatmentDevice } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';
import { toneClass, raisedClass, type Tone } from './tone';
import AcousticBeamOverlay from './AcousticBeamOverlay';

type Layer = NonNullable<TreatmentDevice['interactiveLayers']>[number];
type Illustrations = NonNullable<TreatmentDevice['clinicalIllustrations']>;

/** Focal points along the active plane, as percentages of its width. */
const FOCAL_POINTS = [4, 15, 26, 37, 48, 59, 70, 81, 92];

type Props = {
  layers: Layer[];
  illustrations: Illustrations;
  tone: Tone;
};

/**
 * Depth explorer: a WAI-ARIA tablist of focal depths drives a focal plane drawn over the
 * anatomical cross-section, so each depth is read where it sits in the tissue. A moving line illustration
 * (gliding transducer, focusing beam, pulsing focal points) can be paused; it starts paused under reduced motion.
 */
export default function InteractiveAnatomyExplorer({ layers, illustrations, tone }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  if (layers.length === 0) return null;

  const layer = layers[Math.min(active, layers.length - 1)];
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = `${baseId}-panel`;

  const focusTab = (i: number) => {
    const next = (i + layers.length) % layers.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, () => void> = {
      ArrowDown: () => focusTab(active + 1),
      ArrowRight: () => focusTab(active + 1),
      ArrowUp: () => focusTab(active - 1),
      ArrowLeft: () => focusTab(active - 1),
      Home: () => focusTab(0),
      End: () => focusTab(layers.length - 1),
    };
    const action = keys[event.key];
    if (!action) return;
    event.preventDefault();
    action();
  };

  const rows = [
    { label: 'Transducer', value: layer.transducer },
    { label: 'Target', value: layer.targetSummary },
    { label: 'Why depth matters', value: layer.clinicalRationale },
    { label: 'Typical zone', value: layer.typicalZone },
    { label: 'What you may feel', value: layer.sensationNote },
  ];

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="depth-explorer-title">
      <div className="page-grid items-start gap-y-10">
        <h2 id="depth-explorer-title" className="col-span-4 text-h2 md:col-span-12 lg:col-span-7">
          How ultrasound depths map facial layers
        </h2>
        <p className="col-span-4 max-w-prose text-body text-muted md:col-span-12 lg:col-span-4 lg:col-start-9 lg:self-end">
          Choose a depth to place its focal plane on the cross-section. The dermatologist confirms the real depth on live imaging
          before each pass.
        </p>

        <figure className="col-span-4 md:col-span-12 lg:col-span-7">
          <div className="relative w-full overflow-hidden bg-bg">
            <img
              src={withBasePath(illustrations.anatomyImage)}
              alt={illustrations.anatomyAlt}
              width={1152}
              height={864}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <AcousticBeamOverlay layerId={layer.id} topPercent={layer.topPercent} paused={paused} />
            <div
              aria-hidden
              className="absolute left-[8%] right-[8%] -translate-y-1/2 transition-[top] duration-300 ease-quiet motion-reduce:transition-none"
              style={{ top: `${layer.topPercent}%` }}
            >
              <span className="absolute bottom-full right-0 mb-2 max-w-[92%] bg-field px-3 py-1.5 text-right text-label text-field-ink">
                {layer.depthLabel} · {layer.transducer}
              </span>
              <svg className="block h-3 w-full overflow-visible" role="presentation">
                <line x1="0" x2="100%" y1="6" y2="6" stroke="#1B1816" strokeOpacity="0.55" strokeWidth="1.5" />
                {FOCAL_POINTS.map((x, idx) => (
                  <g key={x}>
                    <circle
                      cx={`${x}%`}
                      cy="6"
                      r="4.5"
                      fill="#8C7261"
                      className={`focal-dot ${paused ? '[animation-play-state:paused]' : ''}`}
                      style={{ animationDelay: `${idx * 140}ms` }}
                    />
                    <circle cx={`${x}%`} cy="6" r="1.6" fill="#1B1816" />
                  </g>
                ))}
              </svg>
            </div>
          </div>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-label text-muted">
            <span>Illustrative cross-section. Tissue thickness varies by person and facial zone.</span>
            <button
              type="button"
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
              className="link-quiet min-h-[2.75rem] shrink-0 text-label text-ink motion-reduce:hidden"
            >
              {paused ? 'Play motion' : 'Pause motion'}
            </button>
          </figcaption>
        </figure>

        <div className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:pl-4">
          <div role="tablist" aria-label="Focal depths" aria-orientation="vertical" className="flex flex-col gap-2" onKeyDown={onKeyDown}>
            {layers.map((l, i) => {
              const on = i === active;
              return (
                <button
                  key={l.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={tabId(i)}
                  aria-selected={on}
                  aria-controls={panelId}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex min-h-[3.25rem] w-full items-baseline justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-200 ease-quiet motion-reduce:transition-none ${
                    on ? 'bg-field text-field-ink' : `${raisedClass(tone)} text-ink hover:bg-surface/80`
                  }`}
                >
                  <span className="text-body font-medium">{l.layerName}</span>
                  <span className={`tabular shrink-0 text-small ${on ? 'text-field-muted' : 'text-muted'}`}>{l.depthLabel}</span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" id={panelId} aria-labelledby={tabId(active)} tabIndex={0} className={`${raisedClass(tone)} mt-4 p-6`}>
            <dl className="flex flex-col gap-5">
              {rows.map((r) => (
                <div key={r.label}>
                  <dt className="text-small font-medium text-ink">{r.label}</dt>
                  <dd className="mt-1 text-body text-muted">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
