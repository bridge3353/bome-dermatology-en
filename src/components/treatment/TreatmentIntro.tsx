import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import type { TreatmentDevice } from '@/types/clinic';
import { withBasePath } from '@/lib/assetPath';
import BookButton from '@/components/BookButton';
import MotionReveal from '@/components/MotionReveal';
import UltherapyPrimeHeroStage from './UltherapyPrimeHeroStage';
import { formatReviewDate, toneClass, type Tone } from './tone';

/** Stage: breadcrumb, name, editorial line and clinical facts left; the device on stone right. */
export function TreatmentHero({ device, locale = 'en' }: { device: TreatmentDevice; locale?: LocaleCode }) {
  const ui = getUi(locale);
  const td = ui.treatmentDetail;
  const facts = [
    { label: td.session, value: device.sessionTime },
    { label: td.downtime, value: device.downtime },
    { label: td.comfort, value: device.anesthesia },
    { label: td.recommendedCycle, value: device.recommendedCycle },
  ];
  const editorial = device.editorialHeadline?.trim();
  const lead = editorial || device.headlineSummary;
  const summary = editorial && editorial !== device.headlineSummary ? device.headlineSummary : null;
  const catLabel = ui.categories[device.category];
  const modLabel = device.modality ? ui.modalities[device.modality] : undefined;

  return (
    <section className="bg-bg pb-section pt-12 md:pt-20" aria-labelledby="treatment-title">
      <div className="page-grid items-start gap-y-12">
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:pt-10">
          <nav aria-label={ui.journalPage.article.breadcrumbJournal}>
            <ol className="flex flex-wrap items-baseline gap-x-2 text-small text-muted">
              <li>
                <Link href={localizedPath(locale, '/treatments/')} className="link-quiet">
                  {td.breadcrumbRoot}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                {catLabel}
                {device.modality && device.modality !== 'Medical Device' && modLabel ? <span> · {modLabel}</span> : null}
                {device.isNew ? <span className="font-serif italic text-ink"> · {ui.nav.newlyIntroduced}</span> : null}
              </li>
            </ol>
          </nav>
          <h1 id="treatment-title" className="mt-6 text-h1">
            {device.name}
          </h1>
          <p className="mt-3 text-body text-muted">
            <bdi>{device.manufacturer}</bdi>
            {locale !== 'ko' && device.koreanName && !device.name.includes(device.koreanName) ? (
              <span lang="ko"> · {device.koreanName}</span>
            ) : null}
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
            <BookButton treatmentSlug={device.slug}>{formatTemplate(td.askAbout, { name: device.name })}</BookButton>
            {device.badgeText ? <p className="text-small font-medium text-ink">{device.badgeText}</p> : null}
          </div>
        </div>

        <figure className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
          {device.hardwareConsole ? (
            <UltherapyPrimeHeroStage device={device} />
          ) : (
            <>
              <div className="studio-stage">
                <img src={withBasePath(device.image)} alt={`${device.name} — ${device.manufacturer}`} loading="eager" />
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
export function ReviewLine({
  device,
  locale = 'en',
  className = '',
}: {
  device: TreatmentDevice;
  locale?: LocaleCode;
  className?: string;
}) {
  const { doctors } = getClinicData(locale);
  const td = getUi(locale).treatmentDetail;
  const reviewers = device.clinicalEvidence?.reviewedBy ?? doctors.map((d) => d.name).join(' & ');
  return (
    <p className={`text-small text-muted ${className}`}>
      {td.reviewedByPrefix} {reviewers}
      {device.lastReviewedAt ? (
        <>
          {' '}
          · {td.lastReviewedPrefix}{' '}
          <time dateTime={device.lastReviewedAt}>{formatReviewDate(device.lastReviewedAt, locale)}</time>
        </>
      ) : null}
    </p>
  );
}

/** The short, quotable answer first: question left, answer and quick facts right. */
export function DirectAnswer({
  device,
  tone,
  locale = 'en',
}: {
  device: TreatmentDevice;
  tone: Tone;
  locale?: LocaleCode;
}) {
  const da = device.directAnswer;
  if (!da) return null;
  return (
    <section className={`${toneClass[tone]} py-section`} aria-labelledby="direct-answer-title">
      <div className="page-grid gap-y-10">
        <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-9">
          <h2 id="direct-answer-title" className="text-h3 md:text-h2">
            {da.question}
          </h2>
          <ReviewLine device={device} locale={locale} className="mt-5" />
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
