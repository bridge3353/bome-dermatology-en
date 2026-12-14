'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

type LenisApi = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number | HTMLElement) => void;
};

const noop: LenisApi = {
  stop: () => undefined,
  start: () => undefined,
  scrollTo: (target) => {
    if (typeof window === 'undefined') return;
    if (typeof target === 'number') window.scrollTo({ top: target });
    else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView();
    else target.scrollIntoView();
  },
};

const LenisContext = createContext<LenisApi>(noop);

export function useSmoothScroll(): LenisApi {
  return useContext(LenisContext);
}

/**
 * One smooth-scroll engine (Lenis) wired into GSAP's ticker and ScrollTrigger.
 * Under prefers-reduced-motion the native scroll is left untouched.
 */
export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const [api, setApi] = useState<LenisApi>(noop);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tick: ((time: number) => void) | null = null;

    const teardown = () => {
      if (tick) gsap.ticker.remove(tick);
      tick = null;
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setApi(noop);
    };

    const setup = () => {
      if (media.matches) {
        teardown();
        ScrollTrigger.refresh();
        return;
      }
      const lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      setApi({
        stop: () => lenis.stop(),
        start: () => lenis.start(),
        scrollTo: (target) => lenis.scrollTo(target, { offset: -80 }),
      });
    };

    setup();

    const onChange = () => {
      teardown();
      setup();
    };
    media.addEventListener('change', onChange);

    // Fonts and images shift measurements after first paint.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh).catch(() => undefined);

    return () => {
      media.removeEventListener('change', onChange);
      window.removeEventListener('load', refresh);
      teardown();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}
