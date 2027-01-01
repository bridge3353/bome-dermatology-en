'use client';

import { useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import type { TreatmentDevice } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';
import DeepSeeViewport from './DeepSeeViewport';
import { useInView } from './useInView';

type Layer = NonNullable<TreatmentDevice['interactiveLayers']>[number];

const CYCLE_MS = 3600;
const LINES_PER_STEP = 12;
const PHOTO_WIDTH = 600;

/**
 * Maps the 400×250 screen panel onto the LCD in ultherapy-prime.png (600×800). Solved from the lit
 * panel's corners in the photo: (273.3, 295.3) (477.5, 296.3) (458.7, 425.8) (255.3, 416.2).
 */
const LCD_MATRIX =
  'matrix3d(0.43141774, -0.04657241, 0, -0.00016562, -0.07423641, 0.47995412, 0, -0.00000876, 0, 0, 1, 0, 273.3, 295.3, 0, 1)';

/** Cartridge slots of the on-screen rack, at their position in the photo (panel px). */
const RACK = [
  { transducer: 'DS 10-1.5', top: 130 },
  { transducer: 'DS 7-3.0', top: 156 },
  { transducer: 'DS 4-4.5', top: 207 },
];

const SCALE_TICKS = [0, 1.5, 3, 4.5, 8];

/** Treatment zones over the right-facing profile; the left-facing one is its mirror image. */
const ZONES: { id: NonNullable<Layer['faceZone']>; points: string }[] = [
  { id: 'forehead', points: '139,128 158,125 172,132 179,145 164,147 141,146' },
  { id: 'cheek', points: '131,172 152,169 180,177 180,203 158,204 136,197' },
  { id: 'submental', points: '131,204 158,209 194,208 180,217 175,238 131,238' },
];

function Dots({ color, size }: { color: string; size: number }) {
  return (
    <span className="flex justify-center gap-[3px]">
      {[0, 1, 2].map((i) => (
        <span key={i} className="block rounded-full" style={{ width: size, height: size, backgroundColor: color }} />
      ))}
    </span>
  );
}

/** Live hero stage: the real console photograph with a running demonstration on its touchscreen. */
export default function UltherapyPrimeHeroStage({ device }: { device: TreatmentDevice }) {
  const { ui } = useI18n();
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const inView = useInView(boxRef);

  // Treatment transducers from deep to shallow: DS 4-4.5, DS 7-3.0, DS 10-1.5.
  const cycle = (device.interactiveLayers ?? [])
    .filter((l) => l.transducer.startsWith('DS '))
    .sort((a, b) => (b.depthMm ?? 0) - (a.depthMm ?? 0));
  const count = cycle.length;

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / PHOTO_WIDTH));
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView || count < 2) return;
    const timer = window.setInterval(() => setStep((s) => (s + 1) % count), CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [paused, inView, count]);

  const layer = cycle[step];
  const color = layer?.indicatorColor ?? '#4A7BA7';

  return (
    <>
      <div className="studio-stage p-[7%]" dir="ltr">
        <div ref={boxRef} className="relative aspect-[3/4] w-full">
          <img
            src={withBasePath(device.image)}
            alt={`${device.name} by ${device.manufacturer}, with an illustrative treatment sequence on its touchscreen`}
            width={600}
            height={800}
            loading="eager"
            className="block !p-0"
          />
          {layer ? (
            <div
              aria-hidden
              data-living-demo="true"
              data-motion-paused={paused}
              className="pointer-events-none absolute left-0 top-0 h-[800px] w-[600px] origin-top-left"
              style={{ transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
            >
              <div
                data-ui="prime-hero-screen"
                className="absolute left-0 top-0 h-[250px] w-[400px] origin-top-left text-[8px] font-semibold leading-none text-field-ink"
                style={{ transform: LCD_MATRIX }}
              >
                {/* Depth scale and live DeepSEE window */}
                <div className="absolute left-[62px] top-[19px] h-[80px] w-[260px] bg-[#1D1B1A]" />
                {SCALE_TICKS.map((mm) => (
                  <span
                    key={mm}
                    className="absolute right-[322px] -translate-y-1/2 text-[7px] transition-colors duration-700"
                    style={{ top: 22 + (mm / 8) * 74, color: mm === layer.depthMm ? '#F5F2EE' : '#B9AEA5' }}
                  >
                    {mm === 0 || mm === 8 ? mm : mm.toFixed(1)}
                  </span>
                ))}
                <div className="absolute left-[80px] top-[21px] h-[76px] w-[239px]">
                  <DeepSeeViewport
                    depthMm={layer.depthMm ?? 4.5}
                    color={color}
                    running={!paused && inView}
                    resolution={[480, 152]}
                    lineWidth={2.5}
                    pointSize={4.5}
                  />
                </div>

                {/* Active transducer, line counter, energy and line length */}
                <div className="absolute left-[6px] top-[97px] flex h-[19px] w-[58px] items-center justify-between bg-[#1D1B1A] px-1">
                  <span>
                    <Dots color={color} size={5} />
                    <span className="mt-[2px] block text-[6px]">{layer.transducer}</span>
                  </span>
                  <span className="text-[6.5px]">{layer.frequencyLabel}</span>
                </div>
                <div className="tabular absolute left-[179px] top-[97px] flex h-[19px] w-[42px] items-center justify-center bg-[#1D1B1A] text-[11px]">
                  {(step + 1) * LINES_PER_STEP}/60
                </div>
                <div className="tabular absolute left-[331px] top-[97px] flex h-[19px] w-[31px] items-center justify-center bg-[#1D1B1A]">
                  {layer.sampleEnergy}
                </div>
                <div className="tabular absolute left-[364px] top-[97px] flex h-[19px] w-[32px] items-center justify-center bg-[#1D1B1A]">
                  {layer.lineLengthMm} mm
                </div>

                {/* Cartridge rack */}
                {RACK.map((slot) => {
                  const source = cycle.find((l) => l.transducer === slot.transducer);
                  const on = layer.transducer === slot.transducer;
                  return (
                    <div
                      key={slot.transducer}
                      className="absolute left-[17px] flex h-[23px] w-[34px] flex-col items-center justify-center gap-[3px] rounded-[2px] transition-colors duration-500"
                      style={{ top: slot.top, backgroundColor: on ? '#F5F2EE' : '#4B4844', color: on ? '#1B1816' : '#F5F2EE' }}
                    >
                      <Dots color={source?.indicatorColor ?? '#B9AEA5'} size={5.5} />
                      <span className="text-[6.5px]">{slot.transducer}</span>
                    </div>
                  );
                })}

                {/* Mapped zones, laid over the console's own facial map */}
                <svg viewBox="0 0 400 250" className="absolute inset-0 h-full w-full">
                  {ZONES.map((zone) => (
                    <g
                      key={zone.id}
                      fill={color}
                      className="transition-opacity duration-700"
                      style={{ opacity: zone.id === layer.faceZone || layer.faceZone === 'full' ? 0.55 : 0 }}
                    >
                      <polygon points={zone.points} />
                      <polygon points={zone.points} transform="translate(400 0) scale(-1 1)" />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          ) : null}
        </div>
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4 text-label text-muted">
        <span>{device.shortTagline}</span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="link-quiet -mt-3 min-h-[2.75rem] shrink-0 text-label text-ink"
        >
          {paused ? ui.treatmentDetail.anatomy.playMotion : ui.treatmentDetail.anatomy.pauseMotion}
        </button>
      </figcaption>
    </>
  );
}
