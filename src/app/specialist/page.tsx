import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_PROFILE, DOCTOR_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import { buildPhysicianJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import SpecialistSpotlight from '@/components/SpecialistSpotlight';
import BookButton from '@/components/BookButton';
import ConciergeRow from '@/components/ConciergeRow';

export const metadata: Metadata = {
  title: 'Dr. Hyun-jung Kwon, M.D., board-certified dermatologist',
  description:
    'Dr. Hyun-jung Kwon leads BOMÉ Dermatologic Clinic in Apgujeong, Seoul: board-certified dermatologist, clinical research investigator and member of seven Korean dermatological societies.',
};

export default function SpecialistPage() {
  const d = DOCTOR_PROFILE;
  return (
    <>
      <JsonLd data={buildPhysicianJsonLd()} />

      <section className="pt-[calc(var(--header-h)+clamp(3rem,6vw,6rem))]">
        <div className="page-grid items-end gap-y-10">
          <div className="col-span-4 md:col-span-6">
            <h1 className="text-h1">{d.name}</h1>
            <p className="mt-5 text-lead text-ink">{d.credentials}</p>
            <p className="mt-1 text-body text-muted">
              {d.role} <span lang="ko">· {d.koreanName}</span>
            </p>
            <p className="mt-10 max-w-[44ch] font-serif text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-[1.15] text-ink">
              {d.headline}
            </p>
            <div className="mt-10">
              <BookButton>Book a consultation with Dr. Kwon</BookButton>
            </div>
          </div>
          <figure className="col-span-4 bg-porcelain px-6 pt-8 md:col-span-5 md:col-start-8">
            <img
              src={withBasePath(d.portraitImage)}
              alt={`Portrait of ${d.name}`}
              loading="eager"
              decoding="async"
              className="mx-auto w-full max-w-[30rem]"
            />
          </figure>
        </div>
      </section>

      <section className="py-section" aria-labelledby="greeting-title">
        <div className="page-grid gap-y-10">
          <h2 id="greeting-title" className="col-span-4 text-h2 md:col-span-4">
            A word from Dr. Kwon
          </h2>
          <MotionReveal className="col-span-4 md:col-span-6 md:col-start-6">
            <p className="text-lead text-ink">{d.philosophyLead}</p>
            {d.greetingParagraphs.map((para) => (
              <p key={para.slice(0, 40)} className="mt-6 max-w-prose text-body text-muted">
                {para}
              </p>
            ))}
            <div className="mt-10 inline-block bg-bg">
              <img src={withBasePath(d.signatureImage)} alt={`Signature of ${d.name}`} className="h-16 w-auto" loading="lazy" />
            </div>
          </MotionReveal>
        </div>
      </section>

      <SpecialistSpotlight showLink={false} />

      <section className="py-section" aria-labelledby="principles-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-4">
            <h2 id="principles-title" className="text-h2">
              Consultation principles
            </h2>
            <p className="mt-6 max-w-[36ch] text-body text-muted">
              What every patient can expect in the room, whether it is a first visit or a follow-up.
            </p>
          </MotionReveal>
          <MotionReveal stagger as="dl" className="col-span-4 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            {d.consultationPrinciples.map((p, i) => (
              <div key={p.title} className={i % 2 === 1 ? 'sm:mt-16' : ''}>
                <dt className="font-serif text-h3">{p.title}</dt>
                <dd className="mt-3 text-body text-muted">{p.description}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="guarantee-title">
        <div className="page-grid gap-y-10">
          <h2 id="guarantee-title" className="col-span-4 text-h2 md:col-span-6">
            {CLINIC_PROFILE.specialistHighlight.headline}
          </h2>
          <MotionReveal className="col-span-4 md:col-span-5 md:col-start-8">
            <p className="text-body text-muted">{CLINIC_PROFILE.specialistHighlight.description}</p>
            <Link href="/treatments/" className="link-quiet mt-8 inline-block text-body font-medium">
              See the devices Dr. Kwon calibrates
            </Link>
          </MotionReveal>
        </div>
      </section>

      <ConciergeRow />
    </>
  );
}
