import Link from 'next/link';
import { CLINIC_PROFILE, DOCTOR_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from './MotionReveal';

/**
 * Dark specialist chapter. Dr. Kwon's contoured transparent portrait sits directly on the warm
 * obsidian field without a heavy bright box, paired with an ivory-inverted calligraphic signature.
 */
export default function SpecialistSpotlight({ showLink = true }: { showLink?: boolean }) {
  const d = DOCTOR_PROFILE;
  const h = CLINIC_PROFILE.specialistHighlight;
  const pct = h.statLabel.match(/\d+(?:\.\d+)?\s?%/)?.[0];

  return (
    <section className="bg-field py-section text-field-ink" aria-labelledby="specialist-title">
      <div className="page-grid gap-y-16">
        <MotionReveal className="col-span-4 md:col-span-5">
          <figure className="text-field-ink">
            <img
              src={withBasePath(d.portraitImage)}
              alt={`Portrait of ${d.name}, ${d.credentials}`}
              loading="lazy"
              decoding="async"
              className="mx-auto w-full max-w-[27rem]"
            />
            <figcaption className="mt-8 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end lg:gap-6">
              <div>
                <p className="font-serif text-[1.45rem] leading-tight text-field-ink">{d.name}</p>
                <p className="mt-1 text-small text-field-muted">{d.credentials}</p>
                <p lang="ko" className="mt-1 text-label text-field-muted">
                  {d.koreanName}
                </p>
              </div>
              <img
                src={withBasePath(d.signatureImage)}
                alt={`Signature of ${d.name}`}
                loading="lazy"
                className="h-10 w-auto max-w-[9.5rem] shrink-0 brightness-0 invert opacity-90 lg:h-12"
              />
            </figcaption>
          </figure>
        </MotionReveal>

        <div className="col-span-4 md:col-span-6 md:col-start-7 md:pt-6">
          <MotionReveal>
            {pct ? (
              <p aria-hidden className="tabular font-serif text-[clamp(4.5rem,9vw,8rem)] leading-[0.85] text-field-ink">
                {pct}
              </p>
            ) : null}
            <p className="mt-5 max-w-[34ch] text-lead text-field-ink/85">{h.statLabel}</p>
            <h2 id="specialist-title" className="mt-10 text-h2">
              {h.headline}
            </h2>
            <p className="mt-7 max-w-[46ch] text-body text-field-ink/85">{h.description}</p>
          </MotionReveal>

          <MotionReveal as="ul" stagger className="mt-12 flex flex-col gap-5">
            {d.highlights.map((item) => (
              <li key={item} className="max-w-[52ch] text-body text-field-ink">
                {item}
              </li>
            ))}
          </MotionReveal>

          {h.guarantees.length > 0 ? (
            <MotionReveal as="ul" stagger className="mt-12 grid gap-x-8 gap-y-5 bg-[#24201d] p-7 sm:grid-cols-2 md:p-9">
              {h.guarantees.map((g) => (
                <li key={g} className="text-small text-field-ink/90">
                  {g}
                </li>
              ))}
            </MotionReveal>
          ) : null}
        </div>

        <MotionReveal className="col-span-4 grid gap-8 md:col-span-12 md:grid-cols-12 md:gap-6 md:pt-10">
          <h3 className="text-h3 md:col-span-3">Society memberships</h3>
          <ul className="columns-1 gap-8 text-body sm:columns-2 md:col-span-8 md:col-start-5 lg:columns-3">
            {d.societies.map((s) => (
              <li key={s} className="mb-4 break-inside-avoid leading-snug text-field-ink">
                {s}
              </li>
            ))}
          </ul>
        </MotionReveal>

        {showLink ? (
          <div className="col-span-4 md:col-span-12">
            <Link href="/specialist/" className="link-quiet text-body">
              Read Dr. Kwon&apos;s full profile and consultation principles
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
