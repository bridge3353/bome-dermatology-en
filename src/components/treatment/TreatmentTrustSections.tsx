import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import type { TreatmentDevice } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';
import MotionReveal from '@/components/MotionReveal';
import FaqList from '@/components/FaqList';
import { ReviewLine } from './TreatmentIntro';
import { toneClass, type Tone } from './tone';

type Section = { device: TreatmentDevice; tone: Tone; locale?: LocaleCode };

/** Dermatologist note with portraits and signatures, then evidence, safety and sources. */
export function SpecialistEvidenceSection({ device, tone, locale = 'en' }: Section) {
  const { doctors } = getClinicData(locale);
  const ui = getUi(locale);
  const td = ui.treatmentDetail;
  const ev = device.clinicalEvidence;

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="note-title">
      <div className="page-grid items-center gap-y-10">
        <MotionReveal stagger className="col-span-4 grid grid-cols-2 gap-4 md:col-span-4">
          {doctors.map((doc) => (
            <figure key={doc.koreanName}>
              <img
                src={withBasePath(doc.portraitImage)}
                alt={formatTemplate(ui.home.specialist.portraitAlt, { name: doc.name, credentials: doc.credentials })}
                width={945}
                height={896}
                loading="lazy"
                className="w-full"
              />
              <figcaption className="mt-3 text-label leading-snug text-muted">{doc.name}</figcaption>
            </figure>
          ))}
        </MotionReveal>
        <MotionReveal className="col-span-4 md:col-span-7 md:col-start-6">
          <h2 id="note-title" className="text-h3">
            {formatTemplate(td.noteTitle, { two: doctors.length === 2 ? td.twoWord : '' })}
          </h2>
          <blockquote className="mt-6 font-serif text-[clamp(1.5rem,1.2rem+1.1vw,2.2rem)] leading-[1.25] text-ink">
            {device.specialistNote}
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            {doctors.map((doc) =>
              doc.signatureImage ? (
                <img
                  key={doc.koreanName}
                  src={withBasePath(doc.signatureImage)}
                  alt={formatTemplate(ui.home.specialist.signatureAlt, { name: doc.name })}
                  className="h-11 w-auto"
                  loading="lazy"
                />
              ) : null,
            )}
            <p className="text-small text-muted">
              {doctors.map((doc) => doc.name).join(' & ')} · {doctors[0].credentials}
            </p>
          </div>
        </MotionReveal>

        {ev ? (
          <>
            <MotionReveal className="col-span-4 mt-20 self-start md:col-span-12 lg:col-span-5">
              <h2 id="evidence-title" className="text-h2">
                {td.evidenceTitle}
              </h2>
              <ReviewLine device={device} locale={locale} className="mt-5" />
              <p className="mt-8 max-w-prose text-body text-ink">{ev.safetySummary}</p>
              <p className="mt-4 max-w-prose text-body text-muted">{ev.limitationsNote}</p>
            </MotionReveal>
            {ev.sources.length > 0 ? (
              <MotionReveal className="col-span-4 self-start md:col-span-12 lg:col-span-6 lg:col-start-7 lg:mt-20">
                <h3 className="text-h3">{td.sourcesTitle}</h3>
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
export function AftercareFaqSection({ device, tone, locale = 'en' }: Section) {
  const td = getUi(locale).treatmentDetail;
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="aftercare-title">
      <div className="page-grid gap-y-16">
        <div className="col-span-4 md:col-span-5">
          <h2 id="aftercare-title" className="text-h2">
            {td.aftercareTitle}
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
            {td.faqTitle}
          </h2>
          <FaqList faqs={device.faqs} className="mt-8" />
        </MotionReveal>
      </div>
    </section>
  );
}

/** Complementary devices balanced on the 12-column editorial grid. */
export function PairedDevicesSection({
  device,
  paired,
  tone,
  locale = 'en',
}: Section & { paired: TreatmentDevice[] }) {
  if (paired.length === 0) return null;
  const ui = getUi(locale);
  const td = ui.treatmentDetail;
  const trio = paired.length >= 3;
  const cols = trio ? 'grid-cols-2 sm:grid-cols-3' : paired.length === 2 ? 'grid-cols-2' : 'grid-cols-1 max-w-[20rem]';
  const offset = trio ? 'sm:mt-10' : 'sm:mt-12';
  const fillsRow = (i: number) => trio && i === paired.length - 1 && i % 2 === 0;

  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="paired-title">
      <div className="page-grid items-start gap-y-12">
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
          <h2 id="paired-title" className="text-h2">
            {td.pairedTitle}
          </h2>
          <p className="mt-5 max-w-prose text-body text-muted">
            {formatTemplate(td.pairedLead, { name: device.name })}
          </p>
          <p className="mt-6">
            <Link href={localizedPath(locale, '/treatments/')} className="link-quiet text-small font-medium text-ink">
              {td.exploreAllLink}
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
              <Link href={localizedPath(locale, `/treatments/${s.slug}/`)} className="group block">
                <div className={`studio-stage ${fillsRow(i) ? 'max-sm:aspect-wide' : ''}`}>
                  <img
                    src={withBasePath(s.image)}
                    alt={`${s.name} — ${s.manufacturer}`}
                    loading="lazy"
                    className="group-hover:scale-[1.035]"
                  />
                </div>
                <h3 className="mt-4 font-serif text-h3 group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                  {s.name}
                </h3>
                <p className="mt-1 text-label text-muted">{ui.categories[s.category]}</p>
              </Link>
            </li>
          ))}
        </MotionReveal>
      </div>
    </section>
  );
}
