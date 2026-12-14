'use client';

import { useState } from 'react';
import { withBasePath } from '@/lib/assetPath';

type Props = {
  heroImage: string;
  heroVideo?: string;
  alt?: string;
  className?: string;
  eager?: boolean;
};

/**
 * Renders the topic-matched looping clinical motion graphic video when available,
 * falling back seamlessly to its crisp high-resolution poster image on error or offline.
 */
export default function JournalMedia({ heroImage, heroVideo, alt = '', className = 'aspect-[4/3] w-full object-cover', eager = false }: Props) {
  const [videoFailed, setVideoFailed] = useState(false);

  if (heroVideo && !videoFailed) {
    return (
      <video
        src={withBasePath(heroVideo)}
        poster={withBasePath(heroImage)}
        autoPlay
        muted
        loop
        playsInline
        preload={eager ? 'auto' : 'metadata'}
        aria-hidden={alt === ''}
        aria-label={alt || undefined}
        onError={() => setVideoFailed(true)}
        className={className}
      />
    );
  }

  return (
    <img
      src={withBasePath(heroImage)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
    />
  );
}
