import type { ReactNode } from 'react';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { LOCALE_META, type LocaleCode } from '@/i18n/locales';
import { getLocaleFontLinks } from '@/i18n/fonts';
import I18nProvider, { type ClientClinicInfo } from '@/i18n/I18nProvider';
import { getClinicData, getTreatmentDevices, getUi } from '@/lib/i18nData';
import { buildClinicJsonLd } from '@/lib/seo';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import BookingProvider from '@/components/BookingProvider';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import JsonLd from '@/components/JsonLd';
import type { TreatmentNavItem } from '@/types/clinic';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sans',
  display: 'swap',
});

export default function RootShell({ locale, children }: { locale: LocaleCode; children: ReactNode }) {
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const { clinic, protocols } = getClinicData(locale);
  const devices = getTreatmentDevices(locale);
  const fontLinks = getLocaleFontLinks(locale);

  const navDevices: TreatmentNavItem[] = devices.map(
    ({ slug, name, manufacturer, category, modality, isNew, image }) => ({
      slug,
      name,
      manufacturer,
      category,
      modality,
      isNew,
      image,
    }),
  );

  const clientClinic: ClientClinicInfo = {
    brandName: clinic.brandName,
    legalName: clinic.legalName,
    addressEnglish: clinic.addressEnglish,
    addressKorean: clinic.addressKorean,
    subway: clinic.subway,
    phoneDisplay: clinic.phoneDisplay,
    phoneHref: clinic.phoneHref,
    kakaoUrl: clinic.kakaoUrl,
    naverBookingUrl: clinic.naverBookingUrl,
    koreanSiteUrl: clinic.koreanSiteUrl,
    businessNumber: clinic.businessNumber,
    hoursNotes: clinic.hoursNotes,
  };

  const clientUi = {
    ...ui,
    pricingPage: {
      ...ui.pricingPage,
      summaryAnswer: '',
    },
  };

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      data-locale={locale}
      className={`${serif.variable} ${sans.variable}`}
    >
      <head>
        {fontLinks.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-bg"
        >
          {ui.nav.skipToContent}
        </a>
        <JsonLd data={buildClinicJsonLd(locale, clinic, ui)} />
        <I18nProvider locale={locale} ui={clientUi} clinic={clientClinic}>
          <SmoothScrollProvider>
            <BookingProvider devices={navDevices}>
              <SiteHeader
                devices={navDevices}
                protocols={protocols}
                additionalMedicalCare={clinic.additionalMedicalCare ?? []}
              />
              <main id="main">{children}</main>
              <SiteFooter locale={locale} />
            </BookingProvider>
          </SmoothScrollProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
