import Link from 'next/link';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getClinicData, getUi } from '@/lib/i18nData';
import { withBasePath } from '@/lib/assetPath';
import Wordmark from './Wordmark';
import LanguageSwitcher from './LanguageSwitcher';

/** The footer is the page's last photograph, evenly darkened so paper type reads everywhere on it. */
export default function SiteFooter({ locale = 'en' }: { locale?: LocaleCode }) {
  const { clinic } = getClinicData(locale);
  const ui = getUi(locale);
  const fUi = ui.footer;
  const year = new Date().getFullYear();

  const links = [
    { href: localizedPath(locale, '/about/'), label: fUi.links.about },
    { href: localizedPath(locale, '/dermatologist/'), label: fUi.links.dermatologist },
    { href: localizedPath(locale, '/specialist/'), label: fUi.links.specialist },
    { href: localizedPath(locale, '/treatments/'), label: fUi.links.treatments },
    { href: localizedPath(locale, '/pricing/'), label: fUi.links.pricing },
    { href: localizedPath(locale, '/journal/'), label: fUi.links.journal },
    { href: localizedPath(locale, '/visit/'), label: fUi.links.visit },
  ];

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
          <nav aria-label={fUi.ariaLabel} className="md:col-span-3">
            <ul className="flex flex-col gap-3 text-body">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-quiet">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic md:col-span-4 md:col-start-6">
            <p className="text-body">{clinic.addressEnglish}</p>
            <p lang="ko" className="mt-1 text-small text-field-ink/80">
              {clinic.addressKorean}
            </p>
            <p className="mt-4 text-small text-field-ink/80">{clinic.subway}</p>
          </address>

          <div className="flex flex-col gap-3 text-body md:col-span-3 md:col-start-10">
            <a href={clinic.phoneHref} dir="ltr" className="link-quiet tabular self-start">
              {clinic.phoneDisplay}
            </a>
            <a href={clinic.kakaoUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {fUi.kakaoConcierge}
            </a>
            <a href={clinic.naverBookingUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {fUi.naverReservation}
            </a>
            <a href={clinic.koreanSiteUrl} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {fUi.koreanWebsite}
            </a>
          </div>
        </div>

        <div className="mt-14 pt-6">
          <LanguageSwitcher
            currentLocale={locale}
            label={ui.nav.languageLabel}
            ariaLabel={ui.nav.switchLanguageAria}
            variant="footer"
          />
        </div>

        <div className="mt-16">
          <Wordmark monumental className="w-full" />
          <p className="mt-8 text-label text-field-ink/75">
            © {year} {clinic.legalName}. {formatTemplate(fUi.copyrightNotice, { businessNumber: clinic.businessNumber })}
          </p>
        </div>
      </div>
    </footer>
  );
}
