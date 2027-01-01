import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import type { DoctorProfile } from '@/types/clinic';
import MotionReveal from './MotionReveal';

/** Career lines worth showing: current and former roles, without repeating the board credential. */
export function careerLines(d: DoctorProfile): string[] {
  return Array.from(new Set([...d.highlights, ...(d.formerRoles ?? [])])).filter(
    (l) => !/^board-certified/i.test(l) && l.trim().length > 0,
  );
}

/**
 * Dark specialist chapter.
 */
export default function SpecialistSpotlight({
  locale = 'en',
  showLink = true,
}: {
  locale?: LocaleCode;
  showLink?: boolean;
}) {
  const { clinic, doctors } = getClinicData(locale);
  const ui = getUi(locale);
  const sUi = ui.home.specialist;
  const h = clinic.specialistHighlight;
  const pct = h.statLabel.match(/\d+(?:\.\d+)?\s?%/)?.[0];
  const countLabel = doctors.length === 2 ? sUi.twoDoctors : String(doctors.length);

  return (
    <section className="bg-field py-section text-field-ink" aria-labelledby="specialist-title">
      <div className="page-grid gap-y-16">
        <MotionReveal className="col-span-4 md:col-span-5">
          {pct ? (
            <p aria-hidden className="tabular font-serif text-[clamp(4.5rem,9vw,8rem)] leading-[0.85] text-field-ink">
              {pct}
            </p>
          ) : null}
          <p className="mt-6 flex items-center gap-2.5 text-small font-medium text-field-ink">
            <img
              src={withBasePath('/images/brand/dermatologist-badge.png')}
              alt={ui.brand.badgeAlt}
              width={24}
              height={24}
              className="h-6 w-6 shrink-0 object-contain"
            />
            <span>
              {ui.specialistPage.badgeLabel}
              {pct ? ` · ${ui.home.hero.topPrefix} ${pct}` : ''}
            </span>
          </p>
          <p className="mt-2 max-w-[34ch] text-small text-field-muted">{h.statLabel}</p>
        </MotionReveal>

        <MotionReveal className="col-span-4 md:col-span-6 md:col-start-7 md:self-end">
          <h2 id="specialist-title" className="text-h2">
            {countLabel} {sUi.headlineSuffix}
          </h2>
          <p className="mt-7 max-w-[46ch] text-body text-field-ink/85">{h.description}</p>
        </MotionReveal>

        <MotionReveal as="ul" stagger className="col-span-4 grid gap-x-8 gap-y-20 md:col-span-12 md:grid-cols-2 lg:gap-x-16">
          {doctors.map((d, i) => (
            <li key={d.koreanName} className={i % 2 === 1 ? 'md:mt-24' : ''}>
              <img
                src={withBasePath(d.portraitImage)}
                alt={formatTemplate(sUi.portraitAlt, { name: d.name, credentials: d.credentials })}
                width={945}
                height={896}
                loading="lazy"
                decoding="async"
                className="w-full max-w-[24rem]"
              />
              <div className="mt-8 flex items-end justify-between gap-6">
                <div>
                  <h3 className="font-serif text-[1.6rem] leading-tight text-field-ink">{d.name}</h3>
                  <p className="mt-1 text-small text-field-muted">
                    {d.credentials} · {d.role}
                  </p>
                  <p lang="ko" className="mt-1 text-label text-field-muted">
                    {d.koreanName}
                  </p>
                </div>
                {d.signatureImage ? (
                  <img
                    src={withBasePath(d.signatureImage)}
                    alt={formatTemplate(sUi.signatureAlt, { name: d.name })}
                    loading="lazy"
                    className="h-10 w-auto max-w-[9rem] shrink-0 brightness-0 invert opacity-80 lg:h-12"
                  />
                ) : null}
              </div>
              <p className="mt-6 max-w-[40ch] font-serif text-[1.2rem] italic leading-snug text-field-ink/90">
                {d.specialtyFocus ?? d.headline}
              </p>
              <ul className="mt-6 flex flex-col gap-2.5">
                {careerLines(d).map((line) => (
                  <li key={line} className="max-w-[48ch] text-small leading-snug text-field-ink/90">
                    {line}
                  </li>
                ))}
                <li className="text-small leading-snug text-field-muted">
                  {formatTemplate(sUi.societyCountLine, { count: d.societies.length })}
                </li>
              </ul>
            </li>
          ))}
        </MotionReveal>

        {h.guarantees.length > 0 ? (
          <ul className="col-span-4 grid gap-x-8 gap-y-4 bg-[#24201d] p-7 sm:grid-cols-3 md:col-span-12 md:p-9">
            {h.guarantees.map((g) => (
              <li key={g} className="text-small text-field-ink/90">
                {g}
              </li>
            ))}
          </ul>
        ) : null}

        {showLink ? (
          <div className="col-span-4 flex flex-wrap gap-x-10 gap-y-4 md:col-span-12">
            <Link href={localizedPath(locale, '/specialist/')} className="link-quiet text-body">
              {sUi.meetLink}
            </Link>
            <Link href={localizedPath(locale, '/dermatologist/')} className="link-quiet text-body text-field-ink/85">
              {sUi.boardLink}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
