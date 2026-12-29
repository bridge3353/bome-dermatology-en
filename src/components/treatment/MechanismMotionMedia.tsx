'use client';

import { useEffect, useRef, useState } from 'react';
import { withBasePath } from '@/lib/assetPath';

type Props = {
  video: string;
  image: string;
  alt: string;
  caption: string;
};

/**
 * Looping mechanism film for the dark chapter. The static illustration is always underneath and stays if
 * the film fails. The clinic wants the film to run for every visitor, including under reduced motion, so
 * it starts by itself and stops only when the reader pauses it with the always-visible control.
 * Render inside a <figure>: the caption row is its <figcaption>.
 */
export default function MechanismMotionMedia({ video, image, alt, caption }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v || userPausedRef.current) return;
    if (v.preload !== 'auto') v.preload = 'auto';
    v.muted = true; // React leaves `muted` out of the server HTML, and browsers only autoplay muted video.
    v.play().catch(() => setPaused(v.paused));
  };

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && start(), {
      rootMargin: '250px 0px',
      threshold: 0.05,
    });
    observer.observe(v);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      userPausedRef.current = false;
      start();
    } else {
      userPausedRef.current = true;
      v.pause();
    }
  };

  return (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-field">
        <img
          src={withBasePath(image)}
          alt={alt}
          width={1152}
          height={864}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {!failed ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={withBasePath(video)}
            poster={withBasePath(image)}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onError={() => setFailed(true)}
            onCanPlay={start}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
          />
        ) : null}
      </div>
      <figcaption className="mt-3 flex items-start justify-between gap-4">
        <span className="text-label text-field-muted">{caption}</span>
        {!failed ? (
          <button
            type="button"
            onClick={toggle}
            className="-mt-3 inline-flex min-h-[2.75rem] shrink-0 items-center gap-2 px-1 text-label font-medium text-field-ink transition-opacity duration-200 ease-quiet hover:opacity-75 motion-reduce:transition-none"
          >
            <span aria-hidden className="relative inline-block h-3 w-3">
              {paused ? (
                <span className="absolute inset-0 bg-current [clip-path:polygon(0_0,100%_50%,0_100%)]" />
              ) : (
                <>
                  <span className="absolute inset-y-0 left-0 w-[3px] bg-current" />
                  <span className="absolute inset-y-0 right-0 w-[3px] bg-current" />
                </>
              )}
            </span>
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        ) : null}
      </figcaption>
    </>
  );
}
