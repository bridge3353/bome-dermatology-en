import type { Metadata } from 'next';
import Link from 'next/link';
import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import PageIntro from '@/components/PageIntro';
import MotionReveal from '@/components/MotionReveal';
import BookButton from '@/components/BookButton';
import FaqList from '@/components/FaqList';

export const metadata: Metadata = {
  title: 'Visit: hours, Apgujeong Station Exit 4 directions and booking',
  description:
    'Hours, directions from Apgujeong Station Exit 4, parking and booking options for BOMÉ Dermatologic Clinic in Seoul: KakaoTalk, Naver Reservation, phone or an online inquiry.',
};

export default function VisitPage() {
  const c = CLINIC_PROFILE;
  return (
    <>
      <PageIntro
        title="Finding BOMÉ in Apgujeong"
        lead={c.subway}
        image="/images/clinic/corridor.png"
        imageAlt="The arched plaster corridor inside BOMÉ Dermatologic Clinic"
      >
        <div className="flex flex-wrap items-center gap-6">
          <BookButton />
          <Link href="/pricing/" className="link-quiet text-body font-medium text-ink">
            International fee schedule (KRW, VAT incl.)
          </Link>
        </div>
      </PageIntro>

      <section className="py-section" aria-labelledby="where-title">
        <div className="page-grid gap-y-14">
          <MotionReveal className="col-span-4 md:col-span-5">
            <h2 id="where-title" className="text-h2">
              Address and arrival
            </h2>
            <address className="mt-8 not-italic">
              <p className="text-lead text-ink">{c.addressEnglish}</p>
              <p lang="ko" className="mt-2 text-body text-muted">
                {c.addressKorean}
              </p>
            </address>
            <dl className="mt-10 flex flex-col gap-6">
              <div>
                <dt className="text-label text-muted">By subway</dt>
                <dd className="mt-1 text-body">{c.subway}</dd>
              </div>
              <div>
                <dt className="text-label text-muted">By car</dt>
                <dd className="mt-1 text-body">{c.parking}</dd>
              </div>
              <div>
                <dt className="text-label text-muted">Phone</dt>
                <dd className="mt-1 text-body">
                  <a href={c.phoneHref} className="link-quiet tabular">
                    {c.phoneDisplay}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-body font-medium">
              <a href={c.naverMapUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Open in Naver Map
              </a>
              <a href={c.kakaoMapUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Open in Kakao Map
              </a>
            </div>
          </MotionReveal>

          <figure className="col-span-4 md:col-span-5 md:col-start-8 md:mt-24">
            <img
              src={withBasePath('/images/clinic/entrance-signage.png')}
              alt="The illuminated BO/ME emblem at the clinic entrance"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-full object-cover object-[70%_50%]"
            />
            <figcaption className="mt-3 text-label text-muted">Look for the lit emblem on the curved wall.</figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-surface py-section" aria-labelledby="hours-title">
        <div className="page-grid gap-y-12">
          <MotionReveal className="col-span-4 md:col-span-4">
            <h2 id="hours-title" className="text-h2">
              Hours
            </h2>
            <p className="mt-6 text-small text-muted">Korea Standard Time (UTC+9)</p>
          </MotionReveal>
          <MotionReveal className="col-span-4 md:col-span-7 md:col-start-6">
            <table data-ui="hours-table" className="w-full text-[1.0625rem]">
              <caption className="sr-only">Clinic opening hours</caption>
              <tbody>
                {c.hours.map((h) => (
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
            {c.hoursNotes.length > 0 ? (
              <ul className="mt-8 flex flex-col gap-3 text-body text-muted">
                {c.hoursNotes.map((n) => (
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
              Three ways to book
            </h2>
            <p className="mt-6 max-w-[40ch] text-body text-field-ink/80">
              Use whichever channel suits you. Treatment plans are confirmed only after an in-clinic diagnosis by our
              board-certified dermatologists.
            </p>
          </MotionReveal>
          <MotionReveal stagger className="col-span-4 flex flex-col gap-10 md:col-span-6 md:col-start-7">
            <div>
              <h3 className="font-serif text-h3">KakaoTalk</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">
                Message the clinic channel with your dates and the concern you would like examined.
              </p>
              <a href={c.kakaoUrl} target="_blank" rel="noopener noreferrer" className="btn-paper mt-5">
                Open KakaoTalk channel
              </a>
            </div>
            <div>
              <h3 className="font-serif text-h3">Naver Reservation</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">
                Choose an available consultation time directly in Naver&apos;s booking calendar.
              </p>
              <a href={c.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="btn-paper mt-5">
                Book on Naver
              </a>
            </div>
            <div>
              <h3 className="font-serif text-h3">Online inquiry</h3>
              <p className="mt-2 max-w-[44ch] text-body text-field-ink/80">
                Prepare a short note here and send it through the channel you prefer.
              </p>
              <BookButton variant="paper" className="mt-5">
                Write an inquiry
              </BookButton>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="py-section" aria-labelledby="faq-title">
        <div className="page-grid gap-y-10">
          <h2 id="faq-title" className="col-span-4 text-h2 md:col-span-4">
            Before your first visit
          </h2>
          <div className="col-span-4 md:col-span-7 md:col-start-6">
            <FaqList faqs={c.faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
