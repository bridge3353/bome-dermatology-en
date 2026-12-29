import { useEffect, useState, type RefObject } from 'react';

/** True while the element is on screen, so clinical demonstrations only run when they can be seen. */
export function useInView(ref: RefObject<Element>, threshold = 0.15): boolean {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}
