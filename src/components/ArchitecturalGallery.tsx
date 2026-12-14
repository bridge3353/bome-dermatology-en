import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from './MotionReveal';

/**
 * Photographs placed like prints on a gallery wall: each at its own size, every edge on a
 * column line, offsets taken from a small set. On phones the unevenness survives as
 * alternating widths instead of a full-width stack.
 */
const LANDSCAPE = [
  'md:col-span-6 md:col-start-7',
  'md:col-span-7 md:col-start-1',
  'md:col-span-5 md:col-start-8 md:mt-24',
  'md:col-span-8 md:col-start-3',
];
const PORTRAIT = [
  'md:col-span-4 md:col-start-2 md:mt-32',
  'md:col-span-3 md:col-start-9 md:mt-40',
  'md:col-span-4 md:col-start-1',
  'md:col-span-3 md:col-start-6 md:mt-16',
];
const MOBILE = ['w-full', 'w-[72%]', 'ml-auto w-[60%]'];

export default function ArchitecturalGallery({
  title = 'Apgujeong, in plaster and light',
  intro = 'Limestone tones, bronze signage and the winged relief that carries the BO/ME emblem. The rooms were built to slow a visit down.',
  limit = 7,
}: {
  title?: string;
  intro?: string;
  limit?: number;
}) {
  const spaces = CLINIC_PROFILE.interiorSpaces.slice(0, limit);
  let l = 0;
  let p = 0;

  return (
    <section className="py-section" aria-labelledby="gallery-title">
      <div className="page-grid gap-y-6">
        <MotionReveal className="col-span-4 md:col-span-5 md:col-start-3">
          <h2 id="gallery-title" className="text-h2">
            {title}
          </h2>
          <p className="mt-6 max-w-[40ch] text-body text-muted">{intro}</p>
        </MotionReveal>
      </div>

      <div className="page-grid mt-14 gap-y-12 md:mt-20 md:gap-y-24">
        {spaces.map((s, i) => {
          const placement = s.aspect === 'portrait' ? PORTRAIT[p++ % PORTRAIT.length] : LANDSCAPE[l++ % LANDSCAPE.length];
          return (
            <MotionReveal
              key={s.image}
              as="figure"
              className={`col-span-4 ${MOBILE[i % MOBILE.length]} md:ml-0 md:w-auto ${placement}`}
            >
              {i === 0 ? (
                <video
                  src={withBasePath('/video/bome-lounge.mp4')}
                  poster={withBasePath(s.image)}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={s.caption || s.title}
                  className={`w-full object-cover ${s.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}
                />
              ) : (
                <img
                  src={withBasePath(s.image)}
                  alt={s.caption || s.title}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover ${s.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/10]'}`}
                />
              )}
              <figcaption className="mt-3 max-w-[44ch] text-label text-muted">
                <span className="font-medium text-ink">{s.title}</span>
                {s.caption ? <span>. {s.caption}</span> : null}
              </figcaption>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
