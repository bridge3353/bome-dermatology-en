import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_PROFILE, DOCTOR_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import PageIntro from '@/components/PageIntro';
import MotionReveal from '@/components/MotionReveal';
import ArchitecturalGallery from '@/components/ArchitecturalGallery';
import SignatureProtocols from '@/components/SignatureProtocols';
import ConciergeRow from '@/components/ConciergeRow';
import BookButton from '@/components/BookButton';

export const metadata: Metadata = {
  title: 'The clinic and the B.O.M.E method',
  description:
    'BOMÉ Dermatologic Clinic in Apgujeong, Seoul: a diagnosis-first dermatology practice built on Balance, Optimize, Mindful and Elegance.',
};

export default function AboutPage() {
  const c = CLINIC_PROFILE;
  return (
    <>
      <PageIntro
        title="A clinic built around one diagnosis at a time"
        lead={c.tagline}
        image="/images/clinic/entrance-signage.png"
        imageAlt="The illuminated BO/ME emblem on the curved entrance wall, with the reception relief beyond"
      />

      <section className="py-section" aria-labelledby="method-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-4">
            <h2 id="method-title" className="text-h2">
              The B.O.M.E method
            </h2>
            <p className="mt-6 max-w-[36ch] text-body text-muted">{DOCTOR_PROFILE.philosophyLead}</p>
          </MotionReveal>

          <ol className="col-span-4 flex flex-col gap-14 md:col-span-7 md:col-start-6">
            {c.acronymPillars.map((p, i) => (
              <MotionReveal key={p.letter} as="li" className={`grid grid-cols-[auto_1fr] gap-x-6 md:gap-x-10 ${i % 2 ? 'md:ml-[14%]' : ''}`}>
                <span aria-hidden className="font-serif text-[clamp(4rem,8vw,7rem)] leading-[0.8] text-bronze">
                  {p.letter}
                </span>
                <div>
                  <h3 className="text-h3">{p.word}</h3>
                  <p className="mt-3 max-w-[44ch] text-body text-muted">{p.summary}</p>
                </div>
              </MotionReveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="principles-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="principles-title" className="text-h2">
              How a consultation runs
            </h2>
            <p className="mt-6 max-w-[40ch] text-body text-muted">
              {c.specialistHighlight.description}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton />
              <Link href="/specialist/" className="link-quiet text-body font-medium">
                Meet our dermatologists
              </Link>
            </div>
          </MotionReveal>
          <MotionReveal stagger as="dl" className="col-span-4 flex flex-col gap-10 md:col-span-6 md:col-start-7">
            {DOCTOR_PROFILE.consultationPrinciples.map((p) => (
              <div key={p.title}>
                <dt className="font-serif text-h3">{p.title}</dt>
                <dd className="mt-3 max-w-[48ch] text-body text-muted">{p.description}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      <section className="py-section" aria-labelledby="place-title">
        <div className="page-grid items-end gap-y-10">
          <figure className="col-span-4 md:col-span-7">
            <img
              src={withBasePath('/images/clinic/lounge-wide.png')}
              alt="The BOMÉ lounge, finished in plaster, oak and travertine"
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover"
            />
          </figure>
          <MotionReveal className="col-span-4 md:col-span-4 md:col-start-9">
            <h2 id="place-title" className="text-h3">
              Beside Apgujeong Station
            </h2>
            <p className="mt-4 text-body text-muted">{c.addressEnglish}</p>
            <p className="mt-2 text-body text-muted">{c.subway}</p>
            <Link href="/visit/" className="link-quiet mt-6 inline-block text-body font-medium">
              Hours, directions and parking
            </Link>
          </MotionReveal>
        </div>
      </section>

      <ArchitecturalGallery title="Rooms that slow a visit down" limit={8} />
      <SignatureProtocols />
      <ConciergeRow />
    </>
  );
}
