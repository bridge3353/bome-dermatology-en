'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TREATMENT_DEVICES } from '@/data/treatments';
import { withBasePath } from '@/lib/assetPath';
import { useSmoothScroll } from '../SmoothScrollProvider';
import OpticalLaserCanvas from './OpticalLaserCanvas';

type Beat = {
  id: string;
  title: string;
  depth: string;
  layer: string;
  body: string;
  slugs: string[];
  beamX: number;
  image: string;
  imageAlt: string;
};

const BEATS: Beat[] = [
  {
    id: 'mapping',
    title: '3D Diagnostic Mapping',
    depth: '0.05 mm',
    layer: 'Surface geometry, melanin and vascular map',
    body: 'Standardized 3D photography records contour, pigment and redness before any energy is chosen, so every later session is measured against the same baseline.',
    slugs: ['vectra-h2'],
    beamX: 0.34,
    image: '/images/optics/depth-mapping.jpg',
    imageAlt: 'Sculptural anatomical illustration of 3D facial surface contour and topographical mapping lines',
  },
  {
    id: 'lift',
    title: 'Multi-Depth Structural Lift',
    depth: '1.5–4.5 mm',
    layer: 'Dermis to the SMAS layer',
    body: 'Real-time ultrasound imaging places focused points at 1.5, 3.0 and 4.5 mm, while monopolar radiofrequency warms the dermis evenly across the face.',
    slugs: ['ultherapy-prime', 'thermage-flx'],
    beamX: 0.64,
    image: '/images/optics/depth-lift.jpg',
    imageAlt: 'Cross-section illustration of skin layers showing the epidermis, woven dermal collagen, and SMAS fascia',
  },
  {
    id: 'muscle',
    title: 'Muscle & Acoustic Architecture',
    depth: 'Muscle & Fascia',
    layer: 'Facial muscle and connective tissue',
    body: 'Needle-free synchronized muscle stimulation with radiofrequency, paired with acoustic shockwave for contour that the surface alone cannot reach.',
    slugs: ['emface', 'ole-wave'],
    beamX: 0.58,
    image: '/images/optics/depth-muscle.jpg',
    imageAlt: 'Anatomical cheek and jawline illustration showing underlying facial muscles and upward lifting vectors',
  },
  {
    id: 'revival',
    title: 'Barrier & Cellular Revival',
    depth: 'Cellular Recovery',
    layer: 'Barrier, tone and regeneration',
    body: 'Broadband light for tone, an autologous concentrate prepared with the GPS III system, and ultrasound soothing to settle the skin after deeper work.',
    slugs: ['bbl-hero', 'zimmer-gps3', 'ldm-med'],
    beamX: 0.5,
    image: '/images/optics/depth-recovery.jpg',
    imageAlt: 'Macro illustration of intact skin barrier cells calming over gentle ultrasound wave ripples',
  },
];

const deviceBySlug = (slug: string) => TREATMENT_DEVICES.find((d) => d.slug === slug);

/**
 * Dark optics chapter. A sticky anatomical illustration stage with subtle champagne beam motion,
 * depth readout and active device plate follows four clinical beats on scroll or click.
 */
export default function CinematicOpticsStage() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLElement | null>(null);
  const beatRefs = useRef<(HTMLElement | null)[]>([]);
  const lenis = useSmoothScroll();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      beatRefs.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 62%',
          end: 'bottom 62%',
          onToggle: (self) => {
            if (self.isActive) setActive(i);
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const beat = BEATS[active];
  const devices = beat.slugs.map(deviceBySlug).filter((d): d is NonNullable<typeof d> => Boolean(d));
  const lead = devices[0];

  const choose = (i: number) => {
    setActive(i);
    const el = beatRefs.current[i];
    if (window.innerWidth >= 1024 && el) lenis.scrollTo(el);
  };

  return (
    <section
      id="optics-stage"
      ref={rootRef}
      className="bg-[#14110F] text-field-ink"
      aria-labelledby="optics-title"
    >
      <div className="page-x mx-auto max-w-page pt-section">
        <div className="grid gap-6 md:grid-cols-12">
          <h2 id="optics-title" className="text-h2 md:col-span-7">
            Four depths, one diagnosis
          </h2>
          <p className="max-w-[42ch] self-end text-body text-field-muted md:col-span-4 md:col-start-9">
            From a 3D map of the surface to the muscle beneath it, each system is placed at the depth it was built
            for. Choose a depth, or keep scrolling.
          </p>
        </div>
      </div>

      <div className="page-x mx-auto flex max-w-page flex-col gap-x-10 pb-section pt-14 lg:grid lg:grid-cols-12 lg:items-start lg:pt-20">
        {/* Illustrated skin-depth optics stage */}
        <div className="h-[46svh] bg-[#14110F] lg:sticky lg:top-[var(--header-h)] lg:col-span-7 lg:h-[calc(100svh-var(--header-h)-3rem)]">
          <div className="relative isolate h-full overflow-hidden bg-[#14110F]">
            {BEATS.map((b, i) => {
              const on = i === active;
              return (
                <img
                  key={b.id}
                  src={withBasePath(b.image)}
                  alt={b.imageAlt}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className={`absolute inset-0 -z-20 h-full w-full object-cover object-center transition-[opacity,transform] duration-700 ease-quiet ${
                    on ? 'scale-100 opacity-100' : 'scale-[1.03] opacity-0'
                  }`}
                />
              );
            })}
            <div aria-hidden className="absolute inset-0 -z-10">
              <OpticalLaserCanvas intensity={0.26 + active * 0.04} x={beat.beamX} />
            </div>

            {/* Depth callout */}
            <div className="absolute left-4 top-4 bg-[#14110F]/85 px-3 py-2.5 md:left-8 md:top-8 md:px-4 md:py-3" aria-live="polite">
              <p className="tabular font-serif text-[clamp(1.45rem,1.15rem+1.6vw,2.6rem)] leading-none text-field-ink">
                {beat.depth}
              </p>
              <p className="mt-1.5 hidden max-w-[28ch] text-label text-field-ink/85 sm:block">
                Target depth: {beat.layer}
              </p>
            </div>

            {/* Compact dark architectural device plate matching the stage obsidian palette */}
            {lead ? (
              <Link
                href={`/treatments/${lead.slug}/`}
                className="absolute bottom-4 right-4 flex w-auto max-w-[15rem] items-center gap-3 bg-[#1B1715]/90 p-2.5 text-field-ink transition-transform duration-500 ease-quiet hover:-translate-y-1 md:bottom-8 md:right-8 md:w-[20.5rem] md:max-w-none md:gap-4 md:p-3.5"
              >
                <span className="relative block h-12 w-12 shrink-0 overflow-hidden bg-surface md:h-20 md:w-16">
                  <img
                    key={lead.slug}
                    src={withBasePath(lead.image)}
                    alt={`${lead.name} by ${lead.manufacturer}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain p-1 md:p-1.5"
                  />
                </span>
                <span className="min-w-0 pr-1">
                  <span className="block truncate font-serif text-[1.05rem] leading-tight text-field-ink md:text-[1.25rem]">
                    {lead.name}
                  </span>
                  <span className="mt-0.5 block truncate text-label text-field-muted">{lead.manufacturer}</span>
                  {devices.length > 1 ? (
                    <span className="mt-1 hidden truncate text-label text-field-ink/75 md:block">
                      with {devices.slice(1).map((d) => d.name).join(' & ')}
                    </span>
                  ) : null}
                </span>
              </Link>
            ) : null}
          </div>
        </div>

        {/* Quick depth switcher when stacked below desktop */}
        <div role="group" aria-label="Select optical stage depth" className="mt-6 flex flex-wrap gap-2 lg:hidden">
          {BEATS.map((b, i) => {
            const on = i === active;
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`rounded-[2px] px-3 py-2 text-label font-medium transition-colors duration-200 ease-quiet ${
                  on ? 'bg-porcelain text-ink' : 'bg-[#24201d] text-field-ink/85 hover:bg-[#312b27]'
                }`}
              >
                {b.depth}
              </button>
            );
          })}
        </div>

        {/* Narrative beats */}
        <ol className="relative mt-8 flex flex-col gap-6 lg:col-span-5 lg:mt-0 lg:gap-0">
          {BEATS.map((b, i) => {
            const on = i === active;
            const bDevices = b.slugs.map(deviceBySlug).filter((d): d is NonNullable<typeof d> => Boolean(d));
            return (
              <li
                key={b.id}
                ref={(el) => {
                  beatRefs.current[i] = el;
                }}
                className="flex flex-col py-6 lg:min-h-[78svh] lg:justify-center lg:py-10"
              >
                <h3 className="text-h3">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => choose(i)}
                    className={`text-left transition-colors duration-300 ease-quiet ${
                      on ? 'text-field-ink' : 'text-field-muted hover:text-field-ink'
                    }`}
                  >
                    <span className="tabular mb-2 block font-sans text-label text-field-muted">
                      {b.depth}
                    </span>
                    <span className="block">{b.title}</span>
                  </button>
                </h3>
                <p className={`mt-5 max-w-[44ch] text-body ${on ? 'text-field-ink/90' : 'text-field-muted'}`}>
                  {b.body}
                </p>
                <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-small">
                  {bDevices.map((d) => (
                    <Link key={d.slug} href={`/treatments/${d.slug}/`} className="link-quiet font-medium text-field-ink">
                      {d.name}
                    </Link>
                  ))}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
