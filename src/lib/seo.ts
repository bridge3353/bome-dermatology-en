import { LOCALE_CODES, LOCALE_META, localizedPath, type LocaleCode } from '../i18n/locales';
import enUi from '../data/locales/en/ui.json';

import { CLINIC_PROFILE, DOCTOR_PROFILES } from '../data/clinic';
import { INTERNATIONAL_FEE_CATEGORIES, INTERNATIONAL_PRICING_UPDATED } from '../data/pricing';
import type { JournalArticle, TreatmentDevice } from '../types/clinic';

type UiDictionary = typeof enUi;

const context = 'https://schema.org';
const origin = process.env.NEXT_PUBLIC_SITE_URL;
const publicBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '/bome-dermatology-en').replace(/\/$/, '');

export function publicSiteUrl(path: string): string {
  return new URL(`${publicBasePath}${path}`, origin || 'https://bridge3353.github.io').href;
}

function pageUrl(locale: LocaleCode, path: string) {
  return publicSiteUrl(localizedPath(locale, path));
}

export function buildLocaleAlternates(locale: LocaleCode, routePath: string) {
  const languages: Record<string, string> = {};
  for (const code of LOCALE_CODES) languages[LOCALE_META[code].hreflang] = pageUrl(code, routePath);
  languages['x-default'] = pageUrl('en', routePath);
  return { canonical: pageUrl(locale, routePath), languages };
}

const clinicId = `${CLINIC_PROFILE.koreanSiteUrl}#clinic`;
const physicianSlugs = ['hyun-jung-kwon', 'soo-yi-choi'];
function physicianIds(locale: LocaleCode) {
  return physicianSlugs.map((slug) => `${pageUrl(locale, '/specialist/')}#${slug}`);
}
const dermatology = 'https://schema.org/Dermatology';

export function buildClinicJsonLd(locale: LocaleCode = 'en', clinic = CLINIC_PROFILE, ui: UiDictionary = enUi) {
  const url = pageUrl(locale, '/');
  const inLanguage = LOCALE_META[locale].htmlLang;
  const name = clinic.brandName === CLINIC_PROFILE.brandName ? ui.brand.name : clinic.brandName;
  return {
    '@context': context,
    '@type': 'MedicalClinic',
    '@id': clinicId,
    name,
    alternateName: clinic.legalName,
    description: clinic.tagline,
    url,
    inLanguage,
    availableLanguage: ['English', 'Korean', 'Japanese', 'Chinese', 'Mongolian', 'Thai', 'Indonesian', 'Russian', 'Spanish', 'Portuguese', 'French', 'Arabic'],
    sameAs: [CLINIC_PROFILE.koreanSiteUrl, CLINIC_PROFILE.naverMapUrl, CLINIC_PROFILE.kakaoMapUrl],
    subjectOf: { '@type': 'WebSite', '@id': `${url}#website`, name, url, inLanguage, publisher: { '@id': clinicId } },
    telephone: clinic.phoneDisplay,
    image: publicSiteUrl('/images/clinic/reception-wide.png'),
    medicalSpecialty: dermatology,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '5F, A857 Tower, 857 Nonhyeon-ro',
      addressLocality: 'Gangnam-gu',
      addressRegion: 'Seoul',
      addressCountry: 'KR',
    },
    openingHours: ['Mo,Tu,Th,Fr 10:00-13:00', 'Mo,Th,Fr 14:00-19:00', 'Tu 14:00-20:00', 'Sa 10:00-15:00'],
    hasMap: [CLINIC_PROFILE.naverMapUrl, CLINIC_PROFILE.kakaoMapUrl],
    employee: physicianIds(locale).map((id) => ({ '@id': id })),
  };
}

export function buildPhysicianJsonLd(locale: LocaleCode = 'en', doctors = DOCTOR_PROFILES) {
  const ids = physicianIds(locale);
  return doctors.map((doctor, index) => ({
    '@context': context,
    '@type': ['Person', 'Physician'],
    '@id': ids[index],
    sameAs: `${CLINIC_PROFILE.koreanSiteUrl}aboutus/#${physicianSlugs[index]}`,
    inLanguage: LOCALE_META[locale].htmlLang,
    name: doctor.name,
    alternateName: doctor.koreanName,
    honorificPrefix: 'Dr.',
    honorificSuffix: 'M.D.',
    jobTitle: `${doctor.role}, ${doctor.credentials}`,
    url: pageUrl(locale, '/specialist/'),
    image: publicSiteUrl(doctor.portraitImage),
    medicalSpecialty: dermatology,
    worksFor: { '@id': clinicId },
    memberOf: doctor.societies.map((name) => ({ '@type': 'Organization', name })),
  }));
}

export function buildProcedureJsonLd(device: TreatmentDevice, locale: LocaleCode = 'en', ui: UiDictionary = enUi) {
  const url = pageUrl(locale, `/treatments/${device.slug}/`);
  const procedureId = `${url}#procedure`;
  const breadcrumbId = `${url}#breadcrumb`;
  const physicians = physicianIds(locale).map((id) => ({ '@id': id }));
  const imaging = device.slug === 'vectra-h2';
  const percutaneous = device.modality === 'Skin Booster' || device.slug === 'dermashine-pro' || device.slug === 'zimmer-gps3';
  const procedureType = percutaneous ? 'PercutaneousProcedure' : 'NoninvasiveProcedure';
  const illustrations = device.clinicalIllustrations;
  const images = [
    device.image,
    ...(illustrations ? [illustrations.anatomyImage, illustrations.mechanismImage] : []),
  ].filter((src): src is string => Boolean(src));

  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: device.name,
        description: device.headlineSummary,
        inLanguage: LOCALE_META[locale].htmlLang,
        lastReviewed: device.lastReviewedAt ?? '2026-12-28',
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        mainEntity: { '@id': procedureId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': imaging ? 'MedicalTest' : 'MedicalProcedure',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': procedureId,
        url,
        name: device.name,
        alternateName: device.koreanName,
        description: device.headlineSummary,
        image: images.map(publicSiteUrl),
        relevantSpecialty: dermatology,
        ...(!imaging && {
          howPerformed: device.mechanismDescription,
          preparation: device.protocolSteps[0]?.description,
          followup: device.postCare.map(({ guidance }) => guidance).join(' '),
          ...(illustrations?.mechanismVideo && {
            subjectOf: {
              '@type': 'VideoObject',
              name: `${device.name}: ${device.mechanismTitle}`,
              encodingFormat: 'video/mp4',
              description: locale === 'en' && device.slug === 'ultherapy-prime' && device.hardwareConsole
                ? `This animation shows how the ${device.hardwareConsole.modelName} handpiece uses DeepSEE imaging to visualize tissue up to ${device.hardwareConsole.imagingDepthMm} mm below the skin. Interchangeable DS transducers focus ultrasound at 1.5, 3.0 or 4.5 mm.`
                : illustrations.mechanismAlt,
              thumbnailUrl: publicSiteUrl(illustrations.mechanismImage),
              contentUrl: publicSiteUrl(illustrations.mechanismVideo),
              uploadDate: device.lastReviewedAt ?? '2026-12-28',
            },
          }),
          // EXION can use either surface applicators or microneedling.
          ...(device.slug !== 'exion' && { procedureType: `${context}/${procedureType}` }),
        }),
      },
      {
        '@type': 'BreadcrumbList',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.nav.treatments, item: pageUrl(locale, '/treatments/') },
          { '@type': 'ListItem', position: 2, name: device.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': `${url}#faq`,
        mainEntity: device.faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function buildJournalJsonLd(article: JournalArticle, locale: LocaleCode = 'en', clinic = CLINIC_PROFILE, doctors = DOCTOR_PROFILES) {
  const url = pageUrl(locale, `/journal/${article.slug}/`);
  return {
    '@context': context,
    '@type': 'BlogPosting',
    '@id': `${url}#article`, url, mainEntityOfPage: url,
    headline: article.title,
    description: article.excerpt,
    inLanguage: LOCALE_META[locale].htmlLang,
    datePublished: article.publishedAt,
    dateModified: article.syncedAt,
    image: publicSiteUrl(article.heroImage),
    citation: article.sourceUrl,
    articleSection: article.categoryLabel,
    author: article.category === 'doctor-column' && article.author === doctors[0]?.name
      ? { '@type': 'Person', '@id': physicianIds(locale)[0], name: article.author }
      : { '@type': 'Organization', name: article.author },
    ...(article.category === 'doctor-column' && {
      identifier: article.naverLogNo
        ? { '@type': 'PropertyValue', propertyID: 'Naver Blog logNo', value: article.naverLogNo }
        : undefined,
      keywords: article.tags,
      about: article.relatedTreatmentSlugs.flatMap((slug) => {
        const treatmentUrl = pageUrl(locale, `/treatments/${slug}/`);
        return treatmentUrl ? [{ '@id': `${treatmentUrl}#procedure` }] : [];
      }),
    }),
    publisher: { '@id': clinicId, '@type': 'MedicalClinic', name: clinic.brandName },
  };
}

export function buildDermatologistGuideJsonLd(faqs: { question: string; answer: string }[], locale: LocaleCode = 'en', ui: UiDictionary = enUi) {
  const url = pageUrl(locale, '/dermatologist/');
  const physicians = physicianIds(locale).map((id) => ({ '@id': id }));
  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: ui.metadata.dermatologistTitle,
        description: ui.metadata.dermatologistDescription,
        inLanguage: LOCALE_META[locale].htmlLang,
        lastReviewed: '2026-12-29',
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        specialty: dermatology,
        citation: 'https://akd.or.kr/dermatologist',
      },
      {
        '@type': 'BreadcrumbList',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.nav.home, item: pageUrl(locale, '/') },
          { '@type': 'ListItem', position: 2, name: ui.nav.dermatologist, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': `${url}#faq`,
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}

export function buildPricingJsonLd(faqs: { question: string; answer: string }[], locale: LocaleCode = 'en', categories = INTERNATIONAL_FEE_CATEGORIES, ui: UiDictionary = enUi) {
  const url = pageUrl(locale, '/pricing/');
  const catalogId = `${url}#catalog`;
  const physicians = physicianIds(locale).map((id) => ({ '@id': id }));

  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: ui.metadata.pricingTitle,
        description: ui.metadata.pricingDescription,
        inLanguage: LOCALE_META[locale].htmlLang,
        lastReviewed: INTERNATIONAL_PRICING_UPDATED,
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        mainEntity: { '@id': catalogId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'OfferCatalog',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': catalogId,
        name: ui.pricingPage.heroTitle,
        url,
        itemListElement: categories.map((category) => ({
          '@type': 'OfferCatalog',
          name: category.title,
          description: category.summary,
          itemListElement: category.items.map((item) => ({
            '@type': 'Offer',
            name: `${item.name} (${item.unit})`,
            price: String(item.priceKrw),
            priceCurrency: 'KRW',
            availability: 'https://schema.org/InStock',
            url: item.treatmentSlug ? pageUrl(locale, `/treatments/${item.treatmentSlug}/`) : url,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: item.priceKrw,
              priceCurrency: 'KRW',
              valueAddedTaxIncluded: true,
              unitText: item.unit,
            },
            itemOffered: item.treatmentSlug
              ? { '@id': `${pageUrl(locale, `/treatments/${item.treatmentSlug}/`)}#procedure` }
              : {
                  '@type': 'MedicalProcedure',
                  name: item.name,
                  relevantSpecialty: dermatology,
                },
          })),
        })),
      },
      {
        '@type': 'BreadcrumbList',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.nav.home, item: pageUrl(locale, '/') },
          { '@type': 'ListItem', position: 2, name: ui.nav.internationalFeesShort, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
        inLanguage: LOCALE_META[locale].htmlLang,
        '@id': `${url}#faq`,
        mainEntity: faqs.map(({ question, answer }) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  };
}
