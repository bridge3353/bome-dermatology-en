import Link from 'next/link';
import type { TreatmentDevice } from '@/types/clinic';
import { DOCTOR_PROFILES } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import BookButton from '@/components/BookButton';
import MotionReveal from '@/components/MotionReveal';
import UltherapyPrimeHeroStage from './UltherapyPrimeHeroStage';
import { formatReviewDate, toneClass, type Tone } from './tone';

/** Stage: breadcrumb, name, editorial line and clinical facts left; the device on stone right. */
export function TreatmentHero({ device }: { device: TreatmentDevice }) {
  const facts = [
    { label: 'Session', value: device.sessionTime },
    { label: 'Downtime', value: device.downtime },
    { label: 'Comfort', value: device.anesthesia },
    { label: 'Recommended cycle', value: device.recommendedCycle },
  ];
  const editorial = device.editorialHeadline?.trim();
  const lead = editorial || device.headlineSummary;
  const summary = editorial && editorial !== device.headlineSummary ? device.headlineSummary : null;

  return (
    <section className="bg-bg pb-section pt-12 md:pt-20" aria-labelledby="treatment-title">
      <div className="page-grid items-start gap-y-12">
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:pt-10">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-baseline gap-x-2 text-small text-muted">
              <li>
                <Link href="/treatments/" className="link-quiet">
                  Treatments
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                {device.category}
                {device.modality && device.modality !== 'Medical Device' ? <span> · {device.modality}</span> : null}
                {device.isNew ? <span className="font-serif italic text-ink"> · Newly introduced</span> : null}
              </li>
            </ol>
          </nav>
          <h1 id="treatment-title" className="mt-6 text-h1">
            {device.name}
          </h1>
          <p className="mt-3 text-body text-muted">
            {device.manufacturer} <span lang="ko">· {device.koreanName}</span>
          </p>
          <p className="mt-8 max-w-[38ch] text-lead text-ink">{lead}</p>
          {summary ? <p className="mt-4 max-w-prose text-body text-muted">{summary}</p> : null}

          <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-6">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-label text-muted">{f.label}</dt>
                <dd className="tabular mt-1 text-body font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <BookButton treatmentSlug={device.slug}>Ask about {device.name}</BookButton>
            {device.badgeText ? <p className="text-small font-medium text-ink">{device.badgeText}</p> : null}
          </div>
        </div>

        <figure className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
          {device.hardwareConsole ? (
            <UltherapyPrimeHeroStage device={device} />
          ) : (
            <>
              <div className="studio-stage">
                <img src={withBasePath(device.image)} alt={`${device.name} by ${device.manufacturer}`} loading="eager" />
              </div>
              <figcaption className="mt-3 text-label text-muted">{device.shortTagline}</figcaption>
            </>
          )}
        </figure>
      </div>
    </section>
  );
}

/** Who reviewed the page and when, shown wherever freshness matters. */
export function ReviewLine({ device, className = '' }: { device: TreatmentDevice; className?: string }) {
  const reviewers = device.clinicalEvidence?.reviewedBy ?? DOCTOR_PROFILES.map((d) => d.name).join(' & ');
  return (
    <p className={`text-small text-muted ${className}`}>
      Medically reviewed by {reviewers}
      {device.lastReviewedAt ? (
        <>
          {' '}
          · Last reviewed <time dateTime={device.lastReviewedAt}>{formatReviewDate(device.lastReviewedAt)}</time>
        </>
      ) : null}
    </p>
  );
}

/** The short, quotable answer first: question left, answer and quick facts right. */
export function DirectAnswer({ device, tone }: { device: TreatmentDevice; tone: Tone }) {
  const da = device.directAnswer;
  if (!da) return null;
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="direct-answer-title">
      <div className="page-grid gap-y-10">
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-9">
          <h2 id="direct-answer-title" className="text-h3 md:text-h2">
            {da.question}
          </h2>
          <ReviewLine device={device} className="mt-5" />
        </MotionReveal>
        <MotionReveal className="col-span-4 text-lead text-ink md:col-span-12 lg:col-span-6">
          <p>{da.answer}</p>
        </MotionReveal>
        {da.quickFacts.length > 0 ? (
          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {da.quickFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-small font-medium text-ink">{f.label}</dt>
                <dd className="mt-1 text-body text-muted">{f.value}</dd>
              </div>
            ))}
          </MotionReveal>
        ) : null}
      </div>
    </section>
  );
}
