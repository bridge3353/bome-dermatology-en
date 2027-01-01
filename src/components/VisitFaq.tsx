import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import BookButton from './BookButton';
import FaqList from './FaqList';
import MotionReveal from './MotionReveal';

/** Practical facts and the questions people ask first. */
export default function VisitFaq({ locale = 'en' }: { locale?: LocaleCode }) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const vUi = ui.home.visitFaq;

  return (
    <section className="relative py-section" aria-labelledby="visit-title">
      <div className="page-grid gap-y-14">
        <div className="relative col-span-4 md:order-2 md:col-span-6 md:col-start-7">
          <img
            src={withBasePath('/images/clinic/suite-detail.png')}
            alt={vUi.suiteAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover md:aspect-[3/4]"
          />
          <img
            src={withBasePath('/images/clinic/door-plaque.png')}
            alt={vUi.plaqueAlt}
            loading="lazy"
            decoding="async"
            className="absolute -bottom-10 end-4 aspect-square w-[38%] object-cover md:-start-10 md:end-auto md:w-[34%]"
          />
        </div>

        <div className="col-span-4 pt-10 md:order-1 md:col-span-5 md:pt-16">
          <MotionReveal>
            <h2 id="visit-title" className="text-h2">
              {vUi.title}
            </h2>
            <dl className="mt-10 flex flex-col gap-5 text-[1.0625rem] md:text-lg">
              <div>
                <dt className="sr-only">{vUi.addressLabel}</dt>
                <dd>{clinic.addressEnglish}</dd>
              </div>
              <div>
                <dt className="sr-only">{vUi.gettingHereLabel}</dt>
                <dd>{clinic.subway}</dd>
              </div>
              <div>
                <dt className="sr-only">{vUi.hoursLabel}</dt>
                <dd className="tabular">
                  {clinic.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.hours}
                      {h.note ? <span className="text-muted"> ({h.note})</span> : null}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </MotionReveal>

          <FaqList faqs={clinic.faqs.slice(0, 6)} className="mt-14" />

          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <BookButton className="w-full sm:w-auto" />
            <Link href={localizedPath(locale, '/visit/')} className="link-quiet text-body font-medium">
              {vUi.directionsLink}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
