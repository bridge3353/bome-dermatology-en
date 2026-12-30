import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ALL_INTERNATIONAL_FEES,
  INTERNATIONAL_FEE_CATEGORIES,
  INTERNATIONAL_PRICING_EFFECTIVE,
  INTERNATIONAL_PRICING_UPDATED,
  PRICING_FAQS,
} from '@/data/pricing';
import { DOCTOR_PROFILES } from '@/data/clinic';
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

const TOTAL_FEES = ALL_INTERNATIONAL_FEES.length;
const REVIEWERS = DOCTOR_PROFILES.map((d) => d.name).join(' & ');

export const metadata: Metadata = {
  title: 'International Fee Schedule (KRW, 10% VAT Included)',
  description: `Published international fee schedule at BOMÉ Dermatologic Clinic in Gangnam, Seoul: ${TOTAL_FEES} transparent KRW prices including 10% VAT for Ultherapy PRIME, Thermage FLX, BBL HERO, EMFACE, Laetigen Eye, Rejuran, Juvelook, Botox, fillers and medical skincare.`,
  alternates: { canonical: '/pricing/' },
};

const BILLING_FACTS = [
  { label: 'Currency & tax', value: 'Korean Won (KRW), 10% VAT included' },
  { label: 'Schedule effective', value: `${INTERNATIONAL_PRICING_EFFECTIVE} (updated ${formatReviewDate(INTERNATIONAL_PRICING_UPDATED)})` },
  { label: 'Listed items', value: `${TOTAL_FEES} standard procedures across ${INTERNATIONAL_FEE_CATEGORIES.length} categories` },
  { label: 'Confirmation', value: 'Written KRW estimate issued after in-person diagnosis' },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={buildPricingJsonLd(PRICING_FAQS)} />

      <PageIntro
        title="International fee schedule"
        lead={`Standard fees in Korean Won (KRW), 10% VAT included, for international visitors at BOMÉ Dermatologic Clinic in Gangnam, Seoul. Every final plan and shot count is confirmed in writing only after an in-person examination.`}
        image="/images/clinic/reception-wide.png"
        imageAlt="BOMÉ Dermatologic Clinic reception hall in Apgujeong, Gangnam, Seoul"
      >
        <div className="flex flex-wrap items-center gap-6">
          <BookButton>Request a written estimate</BookButton>
          <a href={withBasePath('/pricing.md')} className="link-quiet text-body font-medium">
            Plain-text fee table (.md)
          </a>
        </div>
      </PageIntro>

      <section className="bg-surface py-section" aria-labelledby="pricing-summary-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-9">
            <h2 id="pricing-summary-title" className="text-h3 md:text-h2">
              How much do treatments cost at BOMÉ for international patients?
            </h2>
            <p className="mt-5 text-small text-muted">
              Medically reviewed by {REVIEWERS} · Effective {INTERNATIONAL_PRICING_EFFECTIVE} · Last updated{' '}
              <time dateTime={INTERNATIONAL_PRICING_UPDATED}>{formatReviewDate(INTERNATIONAL_PRICING_UPDATED)}</time>
            </p>
          </MotionReveal>
          <MotionReveal className="col-span-4 text-lead text-ink md:col-span-12 lg:col-span-6">
            <p>
              BOMÉ publishes {TOTAL_FEES} standard international fees in Korean Won (KRW) with 10% VAT already included.
              Ultherapy PRIME starts at KRW 400,000 (100 shots) and KRW 2,000,000 (600 shots); Thermage FLX is
              KRW 2,500,000 (600 shots); and Laetigen Eye is KRW 250,000 (1 cc).
            </p>
          </MotionReveal>
          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 md:col-span-12 lg:col-span-5 lg:col-start-8 lg:grid-cols-1">
            {BILLING_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="text-small font-medium text-ink">{fact.label}</dt>
                <dd className="tabular mt-1 text-body text-muted">{fact.value}</dd>
              </div>
            ))}
          </MotionReveal>
        </div>
      </section>

      <section className="py-section" aria-label="Published international fees">
        <div className="page-x mx-auto max-w-page">
          <PricingDirectory categories={INTERNATIONAL_FEE_CATEGORIES} totalCount={TOTAL_FEES} />
        </div>
      </section>

      <section className="bg-field py-section text-field-ink" aria-labelledby="billing-policy-title">
        <div className="page-grid items-center gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-6">
            <h2 id="billing-policy-title" className="text-h2">
              Diagnosis first, written quote before treatment
            </h2>
            <p className="mt-6 max-w-prose text-lead text-field-ink">
              The same listed unit does not suit every face. Shot counts, filler volume and skin booster placement are
              set only after a board-certified dermatologist examines skin thickness, facial movement and medical history.
            </p>
            <p className="mt-5 max-w-prose text-body text-field-ink/80">
              Procedures that vary by lesion count or customized protocol, including CO2 laser removal, BTL EXION,
              CoolSoniq, Elravie Re2O, Re2O Fine and HydraFacial MD, are quoted individually at consultation.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton variant="paper">Ask about a quote</BookButton>
              <Link href="/treatments/" className="link-quiet text-body font-medium text-field-ink">
                Browse all treatments
              </Link>
            </div>
          </MotionReveal>
          <figure className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8">
            <img
              src={withBasePath('/images/clinic/suite-detail.png')}
              alt="Private consultation and treatment suite at BOMÉ Dermatologic Clinic in Seoul"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-3 text-label text-field-ink/75">
              Private rooms at 5F, A857 Tower, Apgujeong Station Exit 4.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="pricing-faq-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="pricing-faq-title" className="text-h2">
              Fee &amp; billing questions
            </h2>
            <p className="mt-6 max-w-[34ch] text-body text-muted">
              Standard answers for international patients planning a visit to Apgujeong, Gangnam-gu.
            </p>
          </MotionReveal>
          <div className="col-span-4 md:col-span-12 lg:col-span-7 lg:col-start-6">
            <FaqList faqs={PRICING_FAQS} />
          </div>
        </div>
      </section>

      <ConciergeRow />
    </>
  );
}
