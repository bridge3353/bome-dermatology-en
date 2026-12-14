'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { withBasePath } from '@/lib/assetPath';
import BookButton from '../BookButton';

/**
 * Full-viewport architectural hero: BOMÉ's own reception, the winged relief behind the desk.
 * Type stays readable from frame one; scroll introduces subtle architectural parallax.
 */
export default function HomeHero() {
  const rootRef = useRef<HTMLElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const img = imgRef.current;
    const copy = copyRef.current;
    if (!root || !img || !copy) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(copy, { y: 16 }, { y: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform' });
      gsap.to(img, {
        yPercent: 8,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative isolate flex h-[100svh] min-h-[36rem] items-end overflow-hidden bg-field text-field-ink"
    >
      <img
        ref={imgRef}
        src={withBasePath('/images/clinic/reception-wide.png')}
        alt="BOMÉ reception in Apgujeong: a curved porcelain desk beneath the winged plaster relief and the BO/ME emblem"
        loading="eager"
        decoding="async"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_40%] will-change-transform"
      />
      <div aria-hidden className="scrim-bottom absolute inset-x-0 bottom-0 -z-10 h-[72%]" />

      <div
        ref={copyRef}
        className="page-x mx-auto grid w-full max-w-page gap-8 pb-10 md:grid-cols-12 md:items-end md:pb-14"
      >
        <h1 className="text-[clamp(2.4rem,9.2vw,3.6rem)] leading-[0.98] tracking-[-0.028em] md:col-span-8 md:max-w-[22ch] md:text-[clamp(3.4rem,5.6vw,5.4rem)]">
          Precision dermatology for natural longevity
        </h1>
        <div className="flex flex-col items-start gap-6 md:col-span-4 md:items-end md:text-right">
          <p className="max-w-[34ch] text-body text-field-ink">
            Every plan at BOMÉ begins with a diagnosis by Dr. Hyun-jung Kwon, a board-certified dermatologist,
            beside Apgujeong Station Exit 4 in Seoul.
          </p>
          <BookButton variant="paper" />
        </div>
      </div>
    </section>
  );
}
