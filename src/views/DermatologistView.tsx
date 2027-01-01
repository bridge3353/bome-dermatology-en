import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import { buildDermatologistGuideJsonLd } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';
import ConciergeRow from '@/components/ConciergeRow';

export default function DermatologistView({ locale }: { locale: LocaleCode }) {
  const { clinic, doctors } = getClinicData(locale);
  const ui = getUi(locale);
  const dUi = ui.dermatologistPage;
  const h = clinic.specialistHighlight;

  return (
    <>
      <JsonLd data={buildDermatologistGuideJsonLd(dUi.faqs, locale, ui)} />

      {/* Hero Stage */}
      <section className="bg-bg pb-section pt-[calc(var(--header-h)+clamp(2.5rem,5vw,4.5rem))]" aria-labelledby="board-title">
        <div className="page-grid items-start gap-y-12">
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <nav aria-label={ui.journalPage.article.breadcrumbJournal}>
              <ol className="flex flex-wrap items-baseline gap-x-2 text-small text-muted">
                <li>
                  <Link href={localizedPath(locale, '/')} className="link-quiet">
                    {dUi.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>{dUi.breadcrumbCurrent}</li>
              </ol>
            </nav>
            <h1 id="board-title" className="mt-6 text-h1">
              {dUi.title}
            </h1>
            <p lang="ko" className="mt-4 text-lead text-muted">
              {dUi.koreanSub}
            </p>
            <p className="mt-8 max-w-[46ch] text-lead text-ink">{dUi.heroLead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <BookButton>{dUi.bookCta}</BookButton>
              <Link href={localizedPath(locale, '/specialist/')} className="link-quiet text-small font-medium text-ink">
                {dUi.meetDoctorsLink}
              </Link>
            </div>
          </div>

          <aside className="col-span-4 bg-surface p-8 md:col-span-12 md:p-10 lg:col-span-4 lg:col-start-9">
            <div className="flex items-center gap-5">
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt={ui.brand.badgeAlt}
                width={88}
                height={88}
                loading="eager"
                className="h-20 w-20 shrink-0 object-contain"
              />
              <div>
                <p className="tabular font-serif text-[clamp(2.8rem,4vw,3.8rem)] leading-none text-ink">2%</p>
                <p className="mt-2 text-small font-medium text-ink">{dUi.sealCaption}</p>
              </div>
            </div>
            <p className="mt-6 text-body text-ink/90">{h.statLabel}</p>
            <p className="mt-5 text-small text-muted">
              {dUi.referencePrefix}{' '}
              <a
                href="https://akd.or.kr/dermatologist"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-ink"
              >
                {dUi.referenceLinkText}
              </a>
            </p>
          </aside>
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="bg-surface py-section" aria-labelledby="compare-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-8">
            <h2 id="compare-title" className="text-h2">
              {dUi.compareTitle}
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink/90">{dUi.compareLead}</p>
          </MotionReveal>

          <MotionReveal className="col-span-4 md:col-span-12">
            <div className="flex flex-col gap-8 md:hidden">
              {dUi.comparisonRows.map((row) => (
                <div key={row.criterion}>
                  <p className="text-body font-medium text-ink">
                    {row.criterion}{' '}
                    <span lang="ko" className="text-small font-normal text-muted">
                      · {row.koreanLabel}
                    </span>
                  </p>
                  <dl className="mt-2.5 flex flex-col gap-2 text-small">
                    <div>
                      <dt className="text-muted">{dUi.colGeneral}</dt>
                      <dd className="text-ink/85">{row.general}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-ink">{dUi.colSpecialist}</dt>
                      <dd className="font-medium text-ink">{row.specialist}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>

            <div className="hidden md:block" role="region" aria-labelledby="compare-title" tabIndex={0}>
              <table data-ui="spec-table" className="w-full table-fixed text-small lg:table-auto">
                <thead>
                  <tr className="text-label text-muted">
                    <th scope="col" className="font-medium">{dUi.colCriterion}</th>
                    <th scope="col" className="font-medium">{dUi.colGeneral}</th>
                    <th scope="col" className="font-medium text-ink">{dUi.colSpecialist}</th>
                  </tr>
                </thead>
                <tbody>
                  {dUi.comparisonRows.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row" className="font-medium text-ink">
                        {row.criterion}
                        <span lang="ko" className="block text-label font-normal text-muted">
                          {row.koreanLabel}
                        </span>
                      </th>
                      <td className="text-ink/80">{row.general}</td>
                      <td className="font-medium text-ink">{row.specialist}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Dark Chapter: 11-Year Pathway */}
      <section className="bg-field py-section text-field-ink" aria-labelledby="pathway-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 id="pathway-title" className="text-h2">
              {dUi.pathwayTitle}
            </h2>
            <p className="mt-6 max-w-prose text-body text-field-ink/85">{dUi.pathwayLead}</p>
          </MotionReveal>

          <MotionReveal as="ol" stagger className="col-span-4 flex list-none flex-col gap-10 md:col-span-12 lg:col-span-7 lg:col-start-6">
            {dUi.pathwaySteps.map((item, idx) => (
              <li key={item.step} className="flex flex-col gap-2 sm:grid sm:grid-cols-[10rem_1fr] sm:gap-x-6">
                <div className="flex items-start gap-3">
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" className="mt-1.5 shrink-0">
                    <circle
                      cx="7"
                      cy="7"
                      r="5"
                      fill="#8C7261"
                      className="focal-dot"
                      style={{ animationDelay: `${idx * 180}ms` }}
                    />
                    <circle cx="7" cy="7" r="2" fill="#F5F2EE" />
                  </svg>
                  <div>
                    <p className="tabular font-serif text-[1.125rem] leading-snug text-field-ink">{item.step}</p>
                    <p lang="ko" className="text-label text-field-muted">
                      {item.sub}
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-h3 leading-snug text-field-ink">{item.title}</h3>
                  <p className="mt-2 max-w-prose text-body text-field-ink/85">{item.detail}</p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* How to Verify in Korea */}
      <section className="bg-bg py-section" aria-labelledby="verify-title">
        <div className="page-grid items-start gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
            <h2 id="verify-title" className="text-h2">
              {dUi.verifyTitle}
            </h2>
            <p className="mt-6 max-w-prose text-body text-ink/90">{dUi.verifyLead}</p>
            <p className="mt-6">
              <a
                href="https://akd.or.kr/dermatologist/verify"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-small font-medium text-ink"
              >
                {dUi.verifyGuideLink}
              </a>
            </p>
          </MotionReveal>

          <MotionReveal as="ol" stagger className="col-span-4 flex list-none flex-col gap-10 md:col-span-12 lg:col-span-6 lg:col-start-7">
            {dUi.verificationSteps.map((item, i) => (
              <li key={item.title} className="grid grid-cols-[2.75rem_1fr] gap-x-4">
                <span className="flex items-center gap-2 pt-1">
                  <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="shrink-0">
                    <circle
                      cx="5"
                      cy="5"
                      r="4"
                      fill="#8C7261"
                      className="focal-dot"
                      style={{ animationDelay: `${i * 220}ms` }}
                    />
                  </svg>
                  <span className="tabular font-serif text-h3 leading-none text-ink">{i + 1}</span>
                </span>
                <div>
                  <h3 className="text-h3 leading-snug text-ink">{item.title}</h3>
                  <p className="mt-3 max-w-prose text-body text-ink/90">{item.detail}</p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Three Clinical Pillars & BOMÉ Doctors */}
      <section className="bg-surface py-section" aria-labelledby="pillars-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-7">
            <h2 id="pillars-title" className="text-h2">
              {dUi.pillarsTitle}
            </h2>
            <p className="mt-5 max-w-prose text-lead text-ink/90">{dUi.pillarsLead}</p>
          </MotionReveal>

          <MotionReveal as="dl" stagger className="col-span-4 grid gap-x-10 gap-y-10 md:col-span-12 md:grid-cols-3">
            {dUi.threePillars.map((pillar) => (
              <div key={pillar.title}>
                <dt className="font-serif text-h3 text-ink">{pillar.title}</dt>
                <dd lang="ko" className="mt-2 text-label text-muted">
                  {pillar.korean}
                </dd>
                <dd className="mt-4 max-w-[38ch] text-body text-ink/90">{pillar.detail}</dd>
              </div>
            ))}
          </MotionReveal>

          <MotionReveal as="ul" stagger className="col-span-4 grid gap-8 md:col-span-12 md:grid-cols-2">
            {doctors.map((doc) => (
              <li key={doc.koreanName} className="flex flex-col gap-6 bg-bg p-6 lg:flex-row lg:items-center">
                <img
                  src={withBasePath(doc.portraitImage)}
                  alt={formatTemplate(ui.home.specialist.portraitAlt, { name: doc.name, credentials: doc.credentials })}
                  width={180}
                  height={171}
                  loading="lazy"
                  className="h-36 w-36 shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <h3 className="font-serif text-h3 text-ink">{doc.name}</h3>
                  <p className="mt-1 text-small font-medium text-muted">
                    {doc.credentials} · {doc.role}
                  </p>
                  <p className="mt-3 text-body text-ink/90">{doc.specialtyFocus ?? doc.headline}</p>
                  <p className="mt-4">
                    <Link href={localizedPath(locale, '/specialist/')} className="link-quiet text-small font-medium text-ink">
                      {dUi.viewProfileLink}
                    </Link>
                  </p>
                </div>
              </li>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Questions */}
      <section className="bg-bg py-section" aria-labelledby="dermatologist-faq-title">
        <div className="page-grid gap-y-10">
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-5">
            <h2 id="dermatologist-faq-title" className="text-h2">
              {dUi.faqTitle}
            </h2>
            <p className="mt-5 max-w-prose text-body text-ink/90">{dUi.faqLead}</p>
          </MotionReveal>
          <MotionReveal className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7">
            <FaqList faqs={dUi.faqs} />
          </MotionReveal>
        </div>
      </section>

      <ConciergeRow locale={locale} />
    </>
  );
}
