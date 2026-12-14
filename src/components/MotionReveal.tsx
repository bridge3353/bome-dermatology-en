'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Seconds of delay after the element enters. */
  delay?: number;
  /** Vertical travel in px. Kept shallow on purpose. */
  y?: number;
  /** Reveal direct children one after another instead of the block. */
  stagger?: boolean;
  id?: string;
};

/**
 * Progressive-enhancement reveal.
 * The server renders content fully visible. Only after mount, and only for elements that
 * start below the fold, does GSAP set a from-state and play it on scroll. Reduced motion,
 * no-JS and above-the-fold content are never hidden.
 */
export default function MotionReveal({
  children,
  as: Tag = 'div',
  className,
  delay = 0,
  y = 28,
  stagger = false,
  id,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return; // already in view: leave it alone

    gsap.registerPlugin(ScrollTrigger);
    const targets = stagger ? Array.from(el.children) : [el];
    if (targets.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: 'power3.out',
          stagger: stagger ? 0.09 : 0,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      );
    }, el);

    // Safety net: printing never scrolls, so drop every from-state before print.
    const reveal = () => ctx.revert();
    window.addEventListener('beforeprint', reveal);

    return () => {
      window.removeEventListener('beforeprint', reveal);
      ctx.revert();
    };
  }, [delay, y, stagger]);

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
