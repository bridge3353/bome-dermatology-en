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
 * Looping mechanism film for the dark chapter. The static illustration is always underneath; the film
 * plays over it unless the reader prefers reduced motion, and the illustration stays if the film fails.
 * Render inside a <figure>: the caption row is its <figcaption>.
 */
export default function MechanismMotionMedia({ video, image, alt, caption }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [paused, setPaused] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(reduce);
    if (!reduce) void videoRef.current?.play().catch(() => undefined);
  }, []);

  const toggle = () => {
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
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            onError={() => setFailed(true)}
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
            aria-pressed={paused}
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
