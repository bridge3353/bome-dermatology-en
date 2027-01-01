import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import { buildPhysicianJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import ConciergeRow from '@/components/ConciergeRow';
import { careerLines } from '@/components/SpecialistSpotlight';

function anchorFor(koreanName: string, index: number) {
  return index === 0 ? 'dr-kwon' : index === 1 ? 'dr-choi' : `dr-${index}-${koreanName.length}`;
}

export default function SpecialistView({ locale }: { locale: LocaleCode }) {
  const { clinic, doctors } = getClinicData(locale);
  const ui = getUi(locale);
  const spUi = ui.specialistPage;
  const h = clinic.specialistHighlight;
  const pct = h.statLabel.match(/\d+(?:\.\d+)?\s?%/)?.[0];

  return (
    <>
      <JsonLd data={buildPhysicianJsonLd(locale, doctors)} />

      <section className="pt-[calc(var(--header-h)+clamp(3rem,6vw,6rem))]">
        <div className="page-grid gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <p className="flex items-center gap-2.5 text-small font-medium text-ink">
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt={ui.brand.badgeAlt}
                width={24}
                height={24}
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span>
                {spUi.badgeLabel}
                {pct ? ` · ${ui.home.hero.topPrefix} ${pct}` : ''}
              </span>
            </p>
            <h1 className="mt-5 text-h1">{spUi.title}</h1>
            <p className="mt-7 max-w-[44ch] text-lead text-muted">{h.description}</p>
            <p className="mt-6">
              <Link href={localizedPath(locale, '/dermatologist/')} className="link-quiet text-small font-medium text-ink">
                {spUi.boardGuideLink}
              </Link>
            </p>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9 md:self-end">
            <p className="text-small text-muted">{h.statLabel}</p>
            <ul className="mt-6 flex flex-col gap-2">
              {doctors.map((d, i) => (
                <li key={d.koreanName}>
                  <a href={`#${anchorFor(d.koreanName, i)}`} className="link-quiet text-body font-medium text-ink">
                    {d.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {doctors.map((d, i) => {
        const id = anchorFor(d.koreanName, i);
        const flip = i % 2 === 1;
        return (
          <article
            key={d.koreanName}
            id={id}
            aria-labelledby={`${id}-title`}
            className={`scroll-mt-[var(--header-h)] py-section ${flip ? 'bg-surface' : ''}`}
          >
            <div className="page-grid gap-y-14">
              <figure className={`col-span-4 md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
                <img
                  src={withBasePath(d.portraitImage)}
                  alt={formatTemplate(ui.home.specialist.portraitAlt, { name: d.name, credentials: d.credentials })}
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
                {d.specialtyFocus ? (
                  <p className="mt-6 max-w-[44ch] font-serif text-[1.25rem] italic leading-snug text-bronze">
                    {d.specialtyFocus}
                  </p>
                ) : null}
                <p className="mt-8 max-w-[40ch] font-serif text-[clamp(1.5rem,1.15rem+1.2vw,2.2rem)] leading-[1.15] text-ink">
                  {d.headline}
                </p>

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
                      alt={formatTemplate(ui.home.specialist.signatureAlt, { name: d.name })}
                      className="mt-10 h-14 w-auto"
                      loading="lazy"
                    />
                  ) : null}
                </MotionReveal>
              </div>

              <MotionReveal className="col-span-4 grid gap-12 md:order-3 md:col-span-12 md:grid-cols-12 md:gap-6">
                <div className="md:col-span-4">
                  <h3 className="text-h3">{spUi.careerHeading}</h3>
                  <ul className="mt-5 flex flex-col gap-3">
                    {careerLines(d).map((line) => (
                      <li key={line} className="text-body leading-snug text-ink">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <h3 className="text-h3">{spUi.societiesHeading}</h3>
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
                <BookButton>{formatTemplate(spUi.bookWithDoctor, { name: d.name })}</BookButton>
              </div>
            </div>
          </article>
        );
      })}

      <section className="bg-field py-section text-field-ink" aria-labelledby="guarantee-title">
        <div className="page-grid gap-y-10">
          <h2 id="guarantee-title" className="col-span-4 text-h2 md:col-span-6">
            {spUi.guaranteeTitle}
          </h2>
          <MotionReveal className="col-span-4 md:col-span-5 md:col-start-8">
            <ul className="flex flex-col gap-3">
              {h.guarantees.map((g) => (
                <li key={g} className="text-body text-field-ink/90">
                  {g}
                </li>
              ))}
            </ul>
            <Link href={localizedPath(locale, '/treatments/')} className="link-quiet mt-10 inline-block text-body font-medium text-field-ink">
              {spUi.treatmentsLink}
            </Link>
          </MotionReveal>
        </div>
      </section>

      <ConciergeRow locale={locale} />
    </>
  );
}
