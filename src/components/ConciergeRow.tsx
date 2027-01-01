import type { LocaleCode } from '@/i18n/locales';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import BookButton from './BookButton';
import MotionReveal from './MotionReveal';

/** Closing row: one sentence, one small photograph of the place, and the real ways to reach the concierge. */
export default function ConciergeRow({ locale = 'en' }: { locale?: LocaleCode }) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const cUi = ui.home.concierge;

  return (
    <section className="pb-[clamp(6rem,9vw,8rem)] pt-[clamp(7rem,11vw,10rem)]" aria-label={cUi.ariaLabel}>
      <MotionReveal className="page-grid items-start gap-y-10">
        <div className="col-span-4 md:col-span-5">
          <h2 className="text-h2">{cUi.title}</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-muted">{cUi.lead}</p>
        </div>

        <img
          src={withBasePath('/images/clinic/terrazzo-emblem.png')}
          alt={cUi.emblemAlt}
          loading="lazy"
          decoding="async"
          className="col-span-4 aspect-square w-24 object-cover md:col-span-2 md:col-start-8 md:w-full md:max-w-[10.5rem]"
        />

        <div className="col-span-4 md:col-span-3 md:col-start-10">
          <p className="text-[1.125rem] font-medium">{cUi.prompt}</p>
          <div className="mt-5 flex flex-col items-start gap-3 text-[1.125rem]">
            <a href={clinic.kakaoUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {cUi.kakao}
            </a>
            <a href={clinic.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {cUi.naver}
            </a>
            <BookButton variant="link">{cUi.inquiry}</BookButton>
          </div>
        </div>

        <p className="col-span-4 text-small text-muted md:col-span-3 md:col-start-10 md:-mt-4">
          {cUi.locationPrefix} {clinic.hoursNotes[0] ?? ''}
        </p>
      </MotionReveal>
    </section>
  );
}
