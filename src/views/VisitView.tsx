import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import PageIntro from '@/components/PageIntro';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';

export default function VisitView({ locale }: { locale: LocaleCode }) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const vUi = ui.visitPage;

  return (
    <>
      <PageIntro
        title={vUi.introTitle}
        lead={clinic.subway}
        image="/images/clinic/corridor.png"
        imageAlt={vUi.introAlt}
      >
        <div className="flex flex-wrap items-center gap-6">
          <BookButton />
          <Link href={localizedPath(locale, '/pricing/')} className="link-quiet text-body font-medium text-ink">
            {vUi.feesLink}
          </Link>
        </div>
      </PageIntro>

      <section className="py-section" aria-labelledby="where-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="where-title" className="text-h2">
              {vUi.whereTitle}
            </h2>
            <address className="mt-8 not-italic">
              <p className="text-lead text-ink">{clinic.addressEnglish}</p>
              <p lang="ko" className="mt-2 text-body text-muted">
                {clinic.addressKorean}
              </p>
            </address>
            <dl className="mt-10 flex flex-col gap-6">
              <div>
                <dt className="text-label text-muted">{vUi.bySubway}</dt>
                <dd className="mt-1 text-body">{clinic.subway}</dd>
              </div>
              <div>
                <dt className="text-label text-muted">{vUi.byCar}</dt>
                <dd className="mt-1 text-body">{clinic.parking}</dd>
              </div>
              <div>
                <dt className="text-label text-muted">{vUi.phone}</dt>
                <dd className="mt-1 text-body">
                  <a href={clinic.phoneHref} className="link-quiet tabular">
                    {clinic.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-body font-medium">
              <a href={clinic.naverMapUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                {vUi.naverMap}
              </a>
              <a href={clinic.kakaoMapUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                {vUi.kakaoMap}
              </a>
            </div>
          </MotionReveal>

          <figure className="col-span-4 md:col-span-5 md:col-start-8 md:mt-24">
            <img
              src={withBasePath('/images/clinic/entrance-signage.png')}
              alt={vUi.signageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[70%_50%]"
            />
            <figcaption className="mt-3 text-label text-muted">{vUi.signageCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="hours-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-4">
            <h2 id="hours-title" className="text-h2">
              {vUi.hoursTitle}
            </h2>
            <p className="mt-6 text-small text-muted">{vUi.timezone}</p>
          </MotionReveal>
          <MotionReveal className="col-span-4 md:col-span-7 md:col-start-6">
            <table data-ui="hours-table" className="w-full text-[1.0625rem]">
              <caption className="sr-only">{vUi.hoursCaption}</caption>
              <tbody>
                {clinic.hours.map((h) => (
                  <tr key={h.days}>
                    <th scope="row" className="font-medium">
                      {h.days}
                    </th>
                    <td className="tabular">{h.hours}</td>
                    <td className="text-muted">{h.note ?? ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {clinic.hoursNotes.length > 0 ? (
              <ul className="mt-8 flex flex-col gap-3 text-body text-muted">
                {clinic.hoursNotes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            ) : null}
          </MotionReveal>
        </div>
      </section>

      <section className="bg-field py-section text-field-ink" aria-labelledby="book-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="book-title" className="text-h2">
              {vUi.bookTitle}
            </h2>
            <p className="mt-6 max-w-[40ch] text-body text-field-ink/80">{vUi.bookLead}</p>
          </MotionReveal>
          <MotionReveal stagger className="col-span-4 flex flex-col gap-10 md:col-span-6 md:col-start-7">
            <div>
              <h3 className="font-serif text-h3">{vUi.kakaoTitle}</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">{vUi.kakaoBody}</p>
              <a href={clinic.kakaoUrl} target="_blank" rel="noopener noreferrer" className="btn-paper mt-5">
                {vUi.kakaoCta}
              </a>
            </div>
            <div>
              <h3 className="font-serif text-h3">{vUi.naverTitle}</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">{vUi.naverBody}</p>
              <a href={clinic.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="btn-paper mt-5">
                {vUi.naverCta}
              </a>
            </div>
            <div>
              <h3 className="font-serif text-h3">{vUi.onlineTitle}</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">{vUi.onlineBody}</p>
              <BookButton variant="paper" className="mt-5">
                {vUi.onlineCta}
              </BookButton>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-section" aria-labelledby="faq-title">
        <div className="page-grid gap-y-10">
          <h2 id="faq-title" className="col-span-4 text-h2 md:col-span-4">
            {vUi.faqTitle}
          </h2>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <FaqList faqs={clinic.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
