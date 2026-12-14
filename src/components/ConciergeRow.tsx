import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import BookButton from './BookButton';
import MotionReveal from './MotionReveal';

/** Closing row: one sentence, one small photograph of the place, and the real ways to reach the concierge. */
export default function ConciergeRow() {
  const c = CLINIC_PROFILE;
  return (
    <section className="pb-[clamp(6rem,9vw,8rem)] pt-[clamp(7rem,11vw,10rem)]" aria-label="Contact the concierge">
      <MotionReveal className="page-grid items-start gap-y-10">
        <div className="col-span-4 md:col-span-5">
          <h2 className="text-h2">Visiting Seoul soon?</h2>
          <p className="mt-5 max-w-[38ch] text-lead text-muted">
            Write before your flight and our concierge will coordinate your diagnosis around your travel dates.
          </p>
        </div>

        <img
          src={withBasePath('/images/clinic/terrazzo-emblem.png')}
          alt="The BOMÉ emblem set into the terrazzo floor"
          loading="lazy"
          decoding="async"
          className="col-span-4 aspect-square w-24 object-cover md:col-span-2 md:col-start-8 md:w-full md:max-w-[10.5rem]"
        />

        <div className="col-span-4 md:col-span-3 md:col-start-10">
          <p className="text-[1.125rem] font-medium">How would you like to reach us?</p>
          <div className="mt-5 flex flex-col items-start gap-3 text-[1.125rem]">
            <a href={c.kakaoUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              KakaoTalk concierge
            </a>
            <a href={c.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              Naver Reservation
            </a>
            <BookButton variant="link">Send an inquiry here</BookButton>
          </div>
        </div>

        <p className="col-span-4 text-small text-muted md:col-span-3 md:col-start-10 md:-mt-4">
          Apgujeong, Seoul. {c.hoursNotes[0] ?? ''}
        </p>
      </MotionReveal>
    </section>
  );
}
