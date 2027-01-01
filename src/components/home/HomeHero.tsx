'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '@/i18n/I18nProvider';
import { withBasePath } from '@/lib/assetPath';
import BookButton from '../BookButton';

const POSTER = '/video/bome-hero-poster.jpg';

/**
 * Full-viewport architectural hero. The reception photograph is always underneath; the reception film
 * plays over it once it can, and the photograph stays if the film is missing.
 */
export default function HomeHero({
  treatmentCount,
  doctorCount = 2,
  specialistStatLabel,
}: {
  treatmentCount: number;
  doctorCount?: number;
  specialistStatLabel?: string;
}) {
  const { ui, lPath, t } = useI18n();
  const heroUi = ui.home.hero;
  const chapters = [
    { href: '#philosophy', label: heroUi.chapters.philosophy },
    { href: '#optics-stage', label: heroUi.chapters.optics },
    { href: '#devices', label: heroUi.chapters.devices },
    { href: '#journal', label: heroUi.chapters.journal },
  ];

  const rootRef = useRef<HTMLElement | null>(null);
  const mediaRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [filmFailed, setFilmFailed] = useState(false);
  const pct = specialistStatLabel?.match(/\d+(?:\.\d+)?\s?%/)?.[0] ?? '2%';

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const copy = copyRef.current;
    if (!root || !media || !copy) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(copy, { y: 16 }, { y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
      gsap.to(media, {
        yPercent: 8,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const toggleFilm = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => undefined);
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section
      ref={rootRef}
      className="relative isolate flex h-[100svh] min-h-[38rem] flex-col justify-end overflow-hidden bg-field text-field-ink"
    >
      <div ref={mediaRef} className="absolute inset-0 -z-20 will-change-transform">
        <img
          src={withBasePath(POSTER)}
          alt={heroUi.posterAlt}
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
        />
        {!filmFailed ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
            src={withBasePath('/video/bome-hero.mp4')}
            poster={withBasePath(POSTER)}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
            onError={() => setFilmFailed(true)}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          />
        ) : null}
      </div>
      <div aria-hidden className="scrim-top absolute inset-x-0 top-0 -z-10 h-[16rem]" />
      <div aria-hidden className="scrim-bottom absolute inset-x-0 bottom-0 -z-10 h-[72%]" />

      {/* Top band: place, credentials, chapters */}
      <div className="absolute inset-x-0 top-[var(--header-h)] hidden h-[3.25rem] bg-[#14110F]/65 lg:block">
        <div className="page-x mx-auto grid h-full max-w-page grid-cols-3 items-center text-small text-field-ink">
          <p>{heroUi.placeLabel}</p>
          <p className="ps-6">
            {doctorCount === 2 ? heroUi.specialistPrefix : heroUi.specialistFallback}
            {pct ? ` · ${heroUi.topPrefix} ${pct}` : ''}
          </p>
          <nav aria-label={heroUi.chaptersAria} className="ps-6">
            <ul className="flex justify-end gap-6">
              {chapters.map((c) => (
                <li key={c.href}>
                  <a href={c.href} className="transition-opacity duration-200 ease-quiet hover:opacity-70">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Bottom band: headline, statement, actions, film control */}
      <div ref={copyRef} className="page-x mx-auto w-full max-w-page pb-8 md:pb-10">
        <div className="grid gap-7 lg:h-[15.5rem] lg:grid-cols-3 lg:items-end lg:gap-0">
          <h1 className="text-[clamp(2.1rem,8.4vw,3.6rem)] leading-[0.98] tracking-[-0.028em] md:text-[clamp(3.2rem,5vw,5rem)] lg:col-span-2 lg:self-center lg:pe-10">
            {heroUi.headline}
          </h1>
          <div className="flex flex-col items-start gap-6 lg:self-center lg:ps-6">
            <p className="max-w-[36ch] text-body text-field-ink">{heroUi.lead}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <BookButton variant="paper" />
              <Link href={lPath('/treatments/')} className="link-quiet text-small font-medium text-field-ink">
                {t(heroUi.exploreTreatments, { count: treatmentCount })}
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between gap-4 text-label text-field-ink/85">
          <p>{heroUi.receptionCaption}</p>
          {!filmFailed ? (
            <button
              type="button"
              aria-pressed={paused}
              onClick={toggleFilm}
              className="inline-flex min-h-[2.75rem] items-center gap-2 px-1 text-label font-medium text-field-ink transition-opacity duration-200 ease-quiet hover:opacity-75"
            >
              <span aria-hidden className="relative inline-block h-3 w-3">
                {paused ? (
                  <span className="absolute inset-0 [clip-path:polygon(0_0,100%_50%,0_100%)] bg-current" />
                ) : (
                  <>
                    <span className="absolute inset-y-0 start-0 w-[3px] bg-current" />
                    <span className="absolute inset-y-0 end-0 w-[3px] bg-current" />
                  </>
                )}
              </span>
              {paused ? heroUi.playFilm : heroUi.pauseFilm}
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
