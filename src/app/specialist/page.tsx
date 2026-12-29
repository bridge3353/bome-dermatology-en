import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_PROFILE, DOCTOR_PROFILES } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import { buildPhysicianJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import ConciergeRow from '@/components/ConciergeRow';
import { careerLines } from '@/components/SpecialistSpotlight';

export const metadata: Metadata = {
  title: 'Our dermatologists: Dr. Hyun-jung Kwon & Dr. Soo-yi Choi',
  description:
    'BOMÉ Dermatologic Clinic in Apgujeong, Seoul is led by two board-certified dermatologists, Dr. Hyun-jung Kwon and Dr. Soo-yi Choi, members of Korean dermatological and laser societies.',
};

function anchorFor(name: string) {
  const surname = name.replace(/^Dr\.\s*/, '').split(',')[0].split(' ').pop() ?? name;
  return `dr-${surname.toLowerCase()}`;
}

function shortName(name: string) {
  return `Dr. ${name.replace(/^Dr\.\s*/, '').split(',')[0].split(' ').pop()}`;
}

export default function SpecialistPage() {
  const h = CLINIC_PROFILE.specialistHighlight;
  const pct = h.statLabel.match(/\d+(?:\.\d+)?\s?%/)?.[0];

  return (
    <>
      <JsonLd data={buildPhysicianJsonLd()} />

      <section className="pt-[calc(var(--header-h)+clamp(3rem,6vw,6rem))]">
        <div className="page-grid gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <p className="flex items-center gap-2.5 text-small font-medium text-ink">
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt="피부과 전문의 공식 인증 마크"
                width={24}
                height={24}
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span>Two Board-Certified Dermatologists{pct ? ` · Top ${pct}` : ''}</span>
            </p>
            <h1 className="mt-5 text-h1">Our dermatologists</h1>
            <p className="mt-7 max-w-[44ch] text-lead text-muted">{h.description}</p>
            <p className="mt-6">
              <Link href="/dermatologist/" className="link-quiet text-small font-medium text-ink">
                Learn how Korean board-certified dermatologists differ from general practitioners
              </Link>
            </p>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-small text-muted">{h.statLabel}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {DOCTOR_PROFILES.map((d) => (
                <li key={d.name}>
                  <a href={`#${anchorFor(d.name)}`} className="link-quiet text-body font-medium text-ink">
                    {d.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {DOCTOR_PROFILES.map((d, i) => {
        const id = anchorFor(d.name);
        const flip = i % 2 === 1;
        return (
          <article
            key={d.name}
            id={id}
            aria-labelledby={`${id}-title`}
            className={`scroll-mt-[var(--header-h)] py-section ${flip ? 'bg-surface' : ''}`}
          >
            <div className="page-grid gap-y-14">
              <figure className={`col-span-4 md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
                <img
                  src={withBasePath(d.portraitImage)}
                  alt={`Portrait of ${d.name}, ${d.credentials}`}
                  width={945}
                  height={896}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="mx-auto w-full max-w-[28rem]"
                />
              </figure>

              <div className={`col-span-4 md:col-span-6 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
                <h2 id={`${id}-title`} className="text-h2">
                  {d.name}
                </h2>
                <p className="mt-4 text-lead text-ink">{d.credentials}</p>
                <p className="mt-1 text-body text-muted">
                  {d.role} <span lang="ko">· {d.koreanName}</span>
                </p>
                {d.specialtyFocus ? <p className="mt-6 max-w-[44ch] font-serif text-[1.25rem] italic leading-snug text-bronze">{d.specialtyFocus}</p> : null}
                <p className="mt-8 max-w-[40ch] font-serif text-[clamp(1.5rem,1.15rem+1.2vw,2.2rem)] leading-[1.15] text-ink">{d.headline}</p>

                <MotionReveal className="mt-10">
                  <p className="text-lead text-ink">{d.philosophyLead}</p>
                  {d.greetingParagraphs.map((para) => (
                    <p key={para.slice(0, 40)} className="mt-6 max-w-prose text-body text-muted">
                      {para}
                    </p>
                  ))}
                  {d.signatureImage ? (
                    <img
                      src={withBasePath(d.signatureImage)}
                      alt={`Signature of ${d.name}`}
                      className="mt-10 h-14 w-auto"
                      loading="lazy"
                    />
                  ) : null}
                </MotionReveal>
              </div>

              <MotionReveal className="col-span-4 grid gap-12 md:order-3 md:col-span-12 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-4">
                  <h3 className="text-h3">Career</h3>
                  <ul className="mt-5 flex flex-col gap-3">
                    {careerLines(d).map((line) => (
                      <li key={line} className="text-body leading-snug text-ink">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <h3 className="text-h3">Society memberships</h3>
                  <ul className="mt-5 columns-1 gap-8 sm:columns-2">
                    {d.societies.map((s) => (
                      <li key={s} className="mb-3 break-inside-avoid text-body leading-snug text-ink">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>

              <MotionReveal stagger as="dl" className="col-span-4 grid gap-x-8 gap-y-10 pt-4 sm:grid-cols-3 md:order-4 md:col-span-12">
                {d.consultationPrinciples.map((p) => (
                  <div key={p.title}>
                    <dt className="font-serif text-h3">{p.title}</dt>
                    <dd className="mt-3 max-w-[36ch] text-body text-muted">{p.description}</dd>
                  </div>
                ))}
              </MotionReveal>

              <div className="col-span-4 md:order-5 md:col-span-12">
                <BookButton>Book a consultation with {shortName(d.name)}</BookButton>
              </div>
            </div>
          </article>
        );
      })}

      <section className="bg-field py-section text-field-ink" aria-labelledby="guarantee-title">
        <div className="page-grid gap-y-10">
          <h2 id="guarantee-title" className="col-span-4 text-h2 md:col-span-6">
            Every plan is set by a board-certified dermatologist
          </h2>
          <MotionReveal className="col-span-4 md:col-span-5 md:col-start-8">
            <ul className="flex flex-col gap-3">
              {h.guarantees.map((g) => (
                <li key={g} className="text-body text-field-ink/90">
                  {g}
                </li>
              ))}
            </ul>
            <Link href="/treatments/" className="link-quiet mt-10 inline-block text-body font-medium text-field-ink">
              See the treatments our dermatologists calibrate
            </Link>
          </MotionReveal>
        </div>
      </section>

      <ConciergeRow />
    </>
  );
}
