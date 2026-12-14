import Link from 'next/link';
import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import BookButton from './BookButton';
import FaqList from './FaqList';
import MotionReveal from './MotionReveal';

/** Practical facts and the questions people ask first, beside a tall photograph of a treatment suite. */
export default function VisitFaq() {
  const c = CLINIC_PROFILE;
  return (
    <section className="relative py-section" aria-labelledby="visit-title">
      <div className="page-grid gap-y-14">
        <div className="relative col-span-4 md:order-2 md:col-span-6 md:col-start-7">
          <img
            src={withBasePath('/images/clinic/suite-detail.png')}
            alt="A BOMÉ treatment suite in warm plaster and porcelain"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] w-full object-cover md:aspect-[3/4]"
          />
          <img
            src={withBasePath('/images/clinic/door-plaque.png')}
            alt="Bronze door plaque at the clinic entrance"
            loading="lazy"
            decoding="async"
            className="absolute -bottom-10 right-4 aspect-square w-[38%] object-cover md:-left-10 md:right-auto md:w-[34%]"
          />
        </div>

        <div className="col-span-4 pt-10 md:order-1 md:col-span-5 md:pt-16">
          <MotionReveal>
            <h2 id="visit-title" className="text-h2">
              Before you visit
            </h2>
            <dl className="mt-10 flex flex-col gap-5 text-[1.0625rem] md:text-lg">
              <div>
                <dt className="sr-only">Address</dt>
                <dd>{c.addressEnglish}</dd>
              </div>
              <div>
                <dt className="sr-only">Getting here</dt>
                <dd>{c.subway}</dd>
              </div>
              <div>
                <dt className="sr-only">Hours</dt>
                <dd className="tabular">
                  {c.hours.map((h) => (
                    <span key={h.days} className="block">
                      {h.days}: {h.hours}
                      {h.note ? <span className="text-muted"> ({h.note})</span> : null}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </MotionReveal>

          <FaqList faqs={c.faqs.slice(0, 6)} className="mt-14" />

          <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <BookButton className="w-full sm:w-auto" />
            <Link href="/visit/" className="link-quiet text-body font-medium">
              Directions and parking
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
