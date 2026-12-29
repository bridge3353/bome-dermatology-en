'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import type { TreatmentDevice } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';
import { toneClass, raisedClass, type Tone } from './tone';
import AcousticBeamOverlay from './AcousticBeamOverlay';
import DeepSeeConsole from './DeepSeeConsole';
import { useInView } from './useInView';

type Layer = NonNullable<TreatmentDevice['interactiveLayers']>[number];
type Illustrations = NonNullable<TreatmentDevice['clinicalIllustrations']>;

/** Focal points along the active plane, as percentages of its width. */
const FOCAL_POINTS = [4, 15, 26, 37, 48, 59, 70, 81, 92];
const TOUR_MS = 3800;
const BRONZE = '#8C7261';

type Props = {
  layers: Layer[];
  illustrations: Illustrations;
  tone: Tone;
};

/**
 * Depth explorer: a WAI-ARIA tablist of focal depths drives a focal plane drawn over the
 * anatomical cross-section and the matching echogram on a DeepSEE readout. The depths step through on their
 * own while the figure is on screen, until the reader picks one. The clinic wants this demonstration to run
 * for every visitor, including under reduced motion, so the pause control is always visible.
 */
export default function InteractiveAnatomyExplorer({ layers, illustrations, tone }: Props) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [autoTour, setAutoTour] = useState(true);
  const [tabFocused, setTabFocused] = useState(false);
  const figureRef = useRef<HTMLElement | null>(null);
  const inView = useInView(figureRef);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();

  useEffect(() => {
    // Stepping would move the selected tab away from a keyboard user, so the tour waits while a tab has focus.
    if (paused || !autoTour || !inView || tabFocused || layers.length < 2) return;
    const timer = window.setTimeout(() => setActive((a) => (a + 1) % layers.length), TOUR_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, autoTour, inView, tabFocused, layers.length]);

  if (layers.length === 0 || !illustrations.anatomyImage) return null;

  const layer = layers[Math.min(active, layers.length - 1)];
  const color = layer.indicatorColor ?? BRONZE;
  const imagingOnly = layer.id === 'depth-deepsee'; // a scan places no thermal points
  const hasConsole = layers.every((l) => l.depthMm !== undefined);
  const tabId = (i: number) => `${baseId}-tab-${i}`;
  const panelId = (i: number) => `${baseId}-panel-${i}`;

  const choose = (i: number) => {
    setAutoTour(false);
    setActive(i);
  };

  const focusTab = (i: number) => {
    const next = (i + layers.length) % layers.length;
    choose(next);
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

  const rowsFor = (l: Layer) => [
    { label: 'Transducer', value: l.transducer },
    { label: 'Target', value: l.targetSummary },
    { label: 'Why depth matters', value: l.clinicalRationale },
    { label: 'Typical zone', value: l.typicalZone },
    { label: 'What you may feel', value: l.sensationNote },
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

        <figure
          ref={figureRef}
          data-living-demo="true"
          data-motion-paused={paused}
          className="col-span-4 md:col-span-12 lg:col-span-7"
        >
          <div className="relative w-full overflow-hidden bg-bg">
            <img
              src={withBasePath(illustrations.anatomyImage)}
              alt={illustrations.anatomyAlt ?? ''}
              width={1152}
              height={864}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <AcousticBeamOverlay layerId={layer.id} topPercent={layer.topPercent} color={color} />
            <div
              aria-hidden
              className="absolute left-[8%] right-[8%] -translate-y-1/2 transition-[top] duration-700 ease-quiet"
              style={{ top: `${layer.topPercent}%` }}
            >
              <span className="absolute bottom-full right-0 mb-2 max-w-[92%] bg-field px-3 py-1.5 text-right text-label text-field-ink">
                {layer.depthLabel} · {layer.transducer}
              </span>
              <svg className="block h-3 w-full overflow-visible" role="presentation">
                <line x1="0" x2="100%" y1="6" y2="6" stroke="#1B1816" strokeOpacity="0.55" strokeWidth="1.5" />
                {(imagingOnly ? [] : FOCAL_POINTS).map((x, idx) => (
                  <g key={x}>
                    <circle
                      cx={`${x}%`}
                      cy="6"
                      r="4.5"
                      fill={color}
                      className="focal-dot"
                      style={{ animationDelay: `${idx * 140}ms` }}
                    />
                    <circle cx={`${x}%`} cy="6" r="1.6" fill="#1B1816" />
                  </g>
                ))}
              </svg>
            </div>
          </div>
          {hasConsole ? (
            <DeepSeeConsole
              layers={layers}
              active={active}
              color={color}
              running={!paused && inView}
              status={`${paused ? 'Paused' : autoTour ? 'Auto-tour' : 'Selected depth'} · ${active + 1} of ${layers.length}`}
            />
          ) : null}
          <figcaption className="mt-3 flex flex-wrap items-start justify-between gap-x-6 text-label text-muted">
            <span className="max-w-[44ch]">
              Illustrative cross-section and echogram. Tissue thickness, energy and line count vary by person and facial zone.
            </span>
            <span className="flex gap-5">
              {!autoTour ? (
                <button
                  type="button"
                  onClick={() => {
                    setAutoTour(true);
                    setPaused(false);
                  }}
                  className="link-quiet min-h-[2.75rem] text-label sm:-mt-3 text-ink"
                >
                  Resume auto-tour
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="link-quiet min-h-[2.75rem] text-label sm:-mt-3 text-ink"
              >
                {paused ? 'Play motion' : 'Pause motion'}
              </button>
            </span>
          </figcaption>
        </figure>

        <div className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:pl-4">
          <div
            role="tablist"
            aria-label="Focal depths"
            aria-orientation="vertical"
            className="flex flex-col gap-2"
            onKeyDown={onKeyDown}
            onFocus={() => setTabFocused(true)}
            onBlur={() => setTabFocused(false)}
          >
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
                  aria-controls={panelId(i)}
                  tabIndex={on ? 0 : -1}
                  onClick={() => choose(i)}
                  className={`flex min-h-[3.25rem] w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors duration-200 ease-quiet motion-reduce:transition-none ${
                    on ? 'bg-field text-field-ink' : `${raisedClass(tone)} text-ink hover:bg-surface/80`
                  }`}
                >
                  <span className="text-body font-medium">{l.layerName}</span>
                  <span className={`tabular flex shrink-0 items-center gap-2 text-small ${on ? 'text-field-muted' : 'text-muted'}`}>
                    {l.indicatorColor ? (
                      <span
                        aria-hidden
                        className={`block h-2 w-2 rounded-full transition-opacity duration-200 ${on ? '' : 'opacity-60'}`}
                        style={{ backgroundColor: l.indicatorColor }}
                      />
                    ) : null}
                    {l.depthLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* All panels share one cell, so the page never shifts while the tour steps through them. */}
          <div className={`${raisedClass(tone)} mt-4 grid`}>
            {layers.map((l, i) => (
              <div
                key={l.id}
                role="tabpanel"
                id={panelId(i)}
                aria-labelledby={tabId(i)}
                tabIndex={i === active ? 0 : -1}
                className={`p-6 [grid-area:1/1] ${i === active ? '' : 'invisible'}`}
              >
                <dl className="flex flex-col gap-5">
                  {rowsFor(l).map((r) => (
                    <div key={r.label}>
                      <dt className="text-small font-medium text-ink">{r.label}</dt>
                      <dd className="mt-1 text-body text-muted">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
