import type { LocaleCode } from '@/i18n/locales';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from './MotionReveal';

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
const MOBILE = ['w-full', 'w-[72%]', 'ms-auto w-[60%]'];

export default function ArchitecturalGallery({
  locale = 'en',
  title,
  intro,
  limit = 7,
}: {
  locale?: LocaleCode;
  title?: string;
  intro?: string;
  limit?: number;
}) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const heading = title ?? ui.home.gallery.homeTitle;
  const subcopy = intro ?? ui.home.gallery.homeIntro;
  const spaces = clinic.interiorSpaces.slice(0, limit);
  let l = 0;
  let p = 0;

  return (
    <section className="py-section" aria-labelledby="gallery-title">
      <div className="page-grid gap-y-6">
        <MotionReveal className="col-span-4 md:col-span-5 md:col-start-3">
          <h2 id="gallery-title" className="text-h2">
            {heading}
          </h2>
          <p className="mt-6 max-w-[40ch] text-body text-muted">{subcopy}</p>
        </MotionReveal>
      </div>

      <div className="page-grid mt-14 gap-y-12 md:mt-20 md:gap-y-24">
        {spaces.map((s, i) => {
          const placement = s.aspect === 'portrait' ? PORTRAIT[p++ % PORTRAIT.length] : LANDSCAPE[l++ % LANDSCAPE.length];
          return (
            <MotionReveal
              key={s.image}
              as="figure"
              className={`col-span-4 ${MOBILE[i % MOBILE.length]} md:ms-0 md:w-auto ${placement}`}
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
