import Link from 'next/link';
import type { TreatmentDevice } from '@/types/clinic';
import { DOCTOR_PROFILES } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '@/components/MotionReveal';
import FaqList from '@/components/FaqList';
import { ReviewLine } from './TreatmentIntro';
import { toneClass, type Tone } from './tone';

type Section = { device: TreatmentDevice; tone: Tone };

/** Dermatologist note with portraits and signatures, then evidence, safety and sources. */
export function SpecialistEvidenceSection({ device, tone }: Section) {
  const ev = device.clinicalEvidence;
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="note-title">
      <div className="page-grid items-center gap-y-10">
        <MotionReveal stagger className="col-span-4 grid grid-cols-2 gap-4 md:col-span-4">
          {DOCTOR_PROFILES.map((doc) => (
            <figure key={doc.name}>
              <img src={withBasePath(doc.portraitImage)} alt={`Portrait of ${doc.name}`} width={945} height={896} loading="lazy" className="w-full" />
              <figcaption className="mt-3 text-label leading-snug text-muted">{doc.name}</figcaption>
            </figure>
          ))}
        </MotionReveal>
        <MotionReveal className="col-span-4 md:col-span-7 md:col-start-6">
          <h2 id="note-title" className="text-h3">
            A note from our {DOCTOR_PROFILES.length === 2 ? 'two ' : ''}board-certified dermatologists
          </h2>
          <blockquote className="mt-6 font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.2rem)] leading-[1.25] text-ink">
            {device.specialistNote}
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {DOCTOR_PROFILES.map((doc) =>
              doc.signatureImage ? (
                <img key={doc.name} src={withBasePath(doc.signatureImage)} alt={`Signature of ${doc.name}`} className="h-11 w-auto" loading="lazy" />
              ) : null,
            )}
            <p className="text-small text-muted">
              {DOCTOR_PROFILES.map((doc) => doc.name).join(' & ')}, {DOCTOR_PROFILES[0].credentials}s
            </p>
          </div>
        </MotionReveal>

        {ev ? (
          <>
            <MotionReveal className="col-span-4 mt-20 self-start md:col-span-12 lg:col-span-5">
              <h2 id="evidence-title" className="text-h2">
                Clinical evidence and safety
              </h2>
              <ReviewLine device={device} className="mt-5" />
              <p className="mt-8 max-w-prose text-body text-ink">{ev.safetySummary}</p>
              <p className="mt-4 max-w-prose text-body text-muted">{ev.limitationsNote}</p>
            </MotionReveal>
            {ev.sources.length > 0 ? (
              <MotionReveal className="col-span-4 self-start md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-20">
                <h3 className="text-h3">Sources consulted</h3>
                <MotionReveal as="ol" stagger className="mt-8 flex list-none flex-col gap-7">
                  {ev.sources.map((s) => (
                    <li key={s.label}>
                      <p className="text-body font-medium text-ink">{s.label}</p>
                      <p className="mt-1 text-small text-muted">
                        {s.publisher} · {s.context}
                      </p>
                    </li>
                  ))}
                </MotionReveal>
              </MotionReveal>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  );
}

/** Aftercare guidance beside the expandable questions. */
export function AftercareFaqSection({ device, tone }: Section) {
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="aftercare-title">
      <div className="page-grid gap-y-16">
        <div className="col-span-4 md:col-span-5">
          <h2 id="aftercare-title" className="text-h2">
            Aftercare
          </h2>
          <MotionReveal as="dl" stagger className="mt-10 flex flex-col gap-8">
            {device.postCare.map((p) => (
              <div key={p.title}>
                <dt className="text-body font-medium">{p.title}</dt>
                <dd className="mt-2 max-w-prose text-body text-muted">{p.guidance}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
        <MotionReveal className="col-span-4 md:col-span-6 md:col-start-7">
          <h2 id="faq-title" className="text-h2">
            Questions
          </h2>
          <FaqList faqs={device.faqs} className="mt-8" />
        </MotionReveal>
      </div>
    </section>
  );
}

/** Complementary devices balanced on the 12-column editorial grid. */
export function PairedDevicesSection({ device, paired, tone }: Section & { paired: TreatmentDevice[] }) {
  if (paired.length === 0) return null;
  const trio = paired.length >= 3;
  const cols = trio ? 'grid-cols-2 sm:grid-cols-3' : paired.length === 2 ? 'grid-cols-2' : 'grid-cols-1 max-w-[20rem]';
  const offset = trio ? 'sm:mt-10' : 'sm:mt-12';
  // On phones a lone last item fills its row with a wide stage instead of leaving a gap.
  const fillsRow = (i: number) => trio && i === paired.length - 1 && i % 2 === 0;
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="paired-title">
      <div className="page-grid items-start gap-y-12">
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
          <h2 id="paired-title" className="text-h2">
            Complementary modalities
          </h2>
          <p className="mt-5 max-w-prose text-body text-muted">
            When layered planning is indicated alongside {device.name}, complementary modalities address separate tissue depths, skin quality, or standardized 3D follow-up.
          </p>
          <p className="mt-6">
            <Link href="/treatments/" className="link-quiet text-small font-medium text-ink">
              Explore all treatments
            </Link>
          </p>
        </MotionReveal>
        <MotionReveal
          as="ul"
          stagger
          className={`col-span-4 grid ${cols} gap-x-5 gap-y-10 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:gap-x-8`}
        >
          {paired.map((s, i) => (
            <li key={s.slug} className={i === 1 ? offset : fillsRow(i) ? 'max-sm:col-span-2' : ''}>
              <Link href={`/treatments/${s.slug}/`} className="group block">
                <div className={`studio-stage ${fillsRow(i) ? 'max-sm:aspect-wide' : ''}`}>
                  <img src={withBasePath(s.image)} alt={`${s.name} by ${s.manufacturer}`} loading="lazy" className="group-hover:scale-[1.035]" />
                </div>
                <h3 className="mt-4 font-serif text-h3 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">{s.name}</h3>
                <p className="mt-1 text-label text-muted">{s.category}</p>
              </Link>
            </li>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
