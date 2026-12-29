'use client';

import { useEffect, useRef, type ElementType, type ReactNode } from 'react';
import { gsap } from 'gsap';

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
 * Server HTML and far-below-the-fold sections remain fully visible (preserving Ctrl+F,
 * anchor jumps, assistive navigation, and tall-page layout integrity). Sections arm
 * just off-screen (240px below the viewport) and reveal once on entry, reverting cleanly
 * if the reader scrolls back up before entry or prints the page.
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
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) return; // already in view on load: leave untouched

    const targets = (stagger ? Array.from(el.children) : [el]) as HTMLElement[];
    if (targets.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startOpacity = reduced ? 0.35 : 0;
    const travelY = reduced ? 0 : y;
    const dur = reduced ? 0.45 : 0.85;
    const stag = stagger ? (reduced ? 0.06 : 0.09) : 0;
    const ease = reduced ? 'power2.out' : 'power3.out';

    let armed = false;
    let played = false;
    let tween: gsap.core.Tween | null = null;

    const arm = () => {
      if (played || armed) return;
      armed = true;
      gsap.set(targets, { opacity: startOpacity, y: travelY });
    };

    const disarm = () => {
      if (played || !armed) return;
      armed = false;
      gsap.set(targets, { clearProps: 'transform,opacity' });
    };

    const armObserver = new IntersectionObserver(
      ([entry]) => {
        if (played) return;
        if (entry.isIntersecting) {
          if (entry.boundingClientRect.top >= window.innerHeight * 0.92) arm();
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          disarm();
        }
      },
      { rootMargin: '0px 0px 240px 0px', threshold: 0 },
    );

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        if (played || !entry.isIntersecting) return;
        played = true;
        armObserver.disconnect();
        playObserver.disconnect();

        if (entry.boundingClientRect.bottom < 0) {
          gsap.set(targets, { clearProps: 'transform,opacity' });
          return;
        }

        tween = armed
          ? gsap.to(targets, {
              opacity: 1,
              y: 0,
              duration: dur,
              delay,
              ease,
              stagger: stag,
              clearProps: 'transform,opacity',
            })
          : gsap.fromTo(
              targets,
              { opacity: startOpacity, y: travelY },
              {
                opacity: 1,
                y: 0,
                duration: dur,
                delay,
                ease,
                stagger: stag,
                clearProps: 'transform,opacity',
              },
            );
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0 },
    );

    if (rect.top <= window.innerHeight + 240) arm();
    armObserver.observe(el);
    playObserver.observe(el);

    const revealAll = () => {
      played = true;
      armObserver.disconnect();
      playObserver.disconnect();
      tween?.kill();
      gsap.set(targets, { clearProps: 'transform,opacity' });
    };
    window.addEventListener('beforeprint', revealAll);

    return () => {
      window.removeEventListener('beforeprint', revealAll);
      armObserver.disconnect();
      playObserver.disconnect();
      tween?.kill();
      gsap.set(targets, { clearProps: 'transform,opacity' });
    };
  }, [delay, y, stagger]);

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
