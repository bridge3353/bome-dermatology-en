import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getPricingData, getUi } from '@/lib/i18nData';
import { buildPricingJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import PageIntro from '@/components/PageIntro';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';
import ConciergeRow from '@/components/ConciergeRow';
import PricingDirectory from '@/components/pricing/PricingDirectory';
import { formatReviewDate } from '@/components/treatment/tone';

export default function PricingView({ locale }: { locale: LocaleCode }) {
  const ui = getUi(locale);
  const pUi = ui.pricingPage;
  const { doctors } = getClinicData(locale);
  const { effectiveLabel, updatedIso, categories, allItems, faqs } = getPricingData(locale);
  const totalFees = allItems.length;
  const reviewers = doctors.map((d) => d.name).join(' & ');
  const formattedUpdated = formatReviewDate(updatedIso, locale);
  const mdPath = locale === 'en' ? '/pricing.md' : `/pricing-${locale}.md`;

  const billingFacts = pUi.facts.map((fact) => ({
    label: fact.label,
    value: formatTemplate(fact.value, {
      effective: effectiveLabel,
      updated: formattedUpdated,
      count: totalFees,
      categories: categories.length,
    }),
  }));

  return (
    <>
      <JsonLd data={buildPricingJsonLd(faqs, locale, categories, ui)} />

      <PageIntro
        title={pUi.heroTitle}
        lead={pUi.heroLead}
        image="/images/clinic/reception-wide.png"
        imageAlt={pUi.heroAlt}
      >
        <div className="flex flex-wrap items-center gap-6">
          <BookButton>{pUi.requestEstimateCta}</BookButton>
          <a href={withBasePath(mdPath)} className="link-quiet text-body font-medium">
            {pUi.markdownTableLink}
          </a>
        </div>
      </PageIntro>

      <section className="bg-surface py-section" aria-labelledby="pricing-summary-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-9">
            <h2 id="pricing-summary-title" className="text-h3 md:text-h2">
              {pUi.summaryTitle}
            </h2>
            <p className="mt-5 text-small text-muted">
              {pUi.reviewedByPrefix} {reviewers} · {pUi.effectivePrefix} {effectiveLabel} · {pUi.lastUpdatedPrefix}{' '}
              <time dateTime={updatedIso}>{formattedUpdated}</time>
            </p>
          </MotionReveal>
          <MotionReveal className="col-span-4 text-lead text-ink md:col-span-12 lg:col-span-6">
            <p>{formatTemplate(pUi.summaryAnswer, { count: totalFees })}</p>
          </MotionReveal>
          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {billingFacts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-small font-medium text-ink">{fact.label}</dt>
                <dd className="tabular mt-1 text-body text-muted">{fact.value}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      <section className="py-section" aria-label={pUi.directoryAria}>
        <div className="page-x mx-auto max-w-page">
          <PricingDirectory categories={categories} totalCount={totalFees} />
        </div>
      </section>

      <section className="bg-field py-section text-field-ink" aria-labelledby="billing-policy-title">
        <div className="page-grid items-center gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-6">
            <h2 id="billing-policy-title" className="text-h2">
              {pUi.policyTitle}
            </h2>
            <p className="mt-6 max-w-prose text-lead text-field-ink">{pUi.policyLead}</p>
            <p className="mt-5 max-w-prose text-body text-field-ink/80">{pUi.policyBody}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton variant="paper">{pUi.askQuoteCta}</BookButton>
              <Link href={localizedPath(locale, '/treatments/')} className="link-quiet text-body font-medium text-field-ink">
                {pUi.browseTreatmentsLink}
              </Link>
            </div>
          </MotionReveal>
          <figure className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8">
            <img
              src={withBasePath('/images/clinic/suite-detail.png')}
              alt={pUi.suiteAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-3 text-label text-field-ink/75">{pUi.suiteCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="pricing-faq-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="pricing-faq-title" className="text-h2">
              {pUi.faqTitle}
            </h2>
            <p className="mt-6 max-w-[34ch] text-body text-muted">{pUi.faqLead}</p>
          </MotionReveal>
          <div className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList faqs={faqs} />
          </div>
        </div>
      </section>

      <ConciergeRow locale={locale} />
    </>
  );
}
