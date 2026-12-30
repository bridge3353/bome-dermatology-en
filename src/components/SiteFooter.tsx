import Link from 'next/link';
import { CLINIC_PROFILE } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import Wordmark from './Wordmark';

const LINKS = [
  { href: '/about/', label: 'The clinic' },
  { href: '/dermatologist/', label: 'Why board-certified' },
  { href: '/specialist/', label: 'Our dermatologists' },
  { href: '/treatments/', label: 'Treatments and devices' },
  { href: '/pricing/', label: 'International fees' },
  { href: '/journal/', label: 'Journal' },
  { href: '/visit/', label: 'Visit and hours' },
];

/** The footer is the page's last photograph, evenly darkened so paper type reads everywhere on it. */
export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-field text-field-ink">
      <img
        src={withBasePath('/images/clinic/lounge-wide.png')}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
        style={{ filter: 'brightness(0.45)' }}
      />
      <div className="page-x mx-auto flex min-h-[88svh] max-w-page flex-col justify-between pb-10 pt-16 md:min-h-[100svh] md:pt-20">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="flex flex-col gap-3 text-body">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-quiet">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic md:col-span-4 md:col-start-6">
            <p className="text-body">{CLINIC_PROFILE.addressEnglish}</p>
            <p lang="ko" className="mt-1 text-small text-field-ink/80">
              {CLINIC_PROFILE.addressKorean}
            </p>
            <p className="mt-4 text-small text-field-ink/80">{CLINIC_PROFILE.subway}</p>
          </address>

          <div className="flex flex-col gap-3 text-body md:col-span-3 md:col-start-10">
            <a href={CLINIC_PROFILE.phoneHref} className="link-quiet tabular">
              {CLINIC_PROFILE.phoneDisplay}
            </a>
            <a href={CLINIC_PROFILE.kakaoUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              KakaoTalk concierge
            </a>
            <a href={CLINIC_PROFILE.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              Naver Reservation
            </a>
            <a href={CLINIC_PROFILE.koreanSiteUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              Korean website
            </a>
          </div>
        </div>

        <div className="mt-24">
          <Wordmark monumental className="w-full" />
          <p className="mt-8 text-label text-field-ink/75">
            © {year} {CLINIC_PROFILE.legalName}. Business registration {CLINIC_PROFILE.businessNumber}. Treatment
            suitability, results and recovery vary by individual and are decided only after an in-person diagnosis.
          </p>
        </div>
      </div>
    </footer>
  );
}
