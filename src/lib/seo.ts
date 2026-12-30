import { CLINIC_PROFILE, DOCTOR_PROFILES } from '../data/clinic';
import { INTERNATIONAL_FEE_CATEGORIES, INTERNATIONAL_PRICING_UPDATED } from '../data/pricing';
import type { JournalArticle, TreatmentDevice } from '../types/clinic';

const context = 'https://schema.org';
const origin = process.env.NEXT_PUBLIC_SITE_URL;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/$/, '');
const publicBasePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '/bome-dermatology-en').replace(/\/$/, '');

function siteUrl(path: string): string | undefined {
  return origin ? new URL(`${basePath}${path}`, origin).href : undefined;
}

export function publicSiteUrl(path: string): string {
  return new URL(`${publicBasePath}${path}`, origin || 'https://bridge3353.github.io').href;
}

const clinicId = `${CLINIC_PROFILE.koreanSiteUrl}#clinic`;
const physicianIds = ['hyun-jung-kwon', 'soo-yi-choi'].map(
  (slug) => `${CLINIC_PROFILE.koreanSiteUrl}aboutus/#${slug}`,
);
const dermatology = 'https://schema.org/Dermatology';

export function buildClinicJsonLd() {
  return {
    '@context': context,
    '@type': 'MedicalClinic',
    '@id': clinicId,
    name: CLINIC_PROFILE.brandName,
    alternateName: CLINIC_PROFILE.legalName,
    url: siteUrl('/') ?? CLINIC_PROFILE.koreanSiteUrl,
    telephone: CLINIC_PROFILE.phoneDisplay,
    image: siteUrl('/images/clinic/reception-wide.png'),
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
    employee: physicianIds.map((id) => ({ '@id': id })),
  };
}

export function buildPhysicianJsonLd() {
  return DOCTOR_PROFILES.map((doctor, index) => ({
    '@context': context,
    '@type': ['Person', 'Physician'],
    '@id': physicianIds[index],
    name: doctor.name,
    alternateName: doctor.koreanName,
    honorificPrefix: 'Dr.',
    honorificSuffix: 'M.D.',
    jobTitle: `${doctor.role}, ${doctor.credentials}`,
    url: siteUrl('/specialist/') ?? `${CLINIC_PROFILE.koreanSiteUrl}aboutus/`,
    image: siteUrl(doctor.portraitImage),
    medicalSpecialty: dermatology,
    worksFor: { '@id': clinicId },
    memberOf: doctor.societies.map((name) => ({ '@type': 'Organization', name })),
  }));
}

export function buildProcedureJsonLd(device: TreatmentDevice) {
  const url = publicSiteUrl(`/treatments/${device.slug}/`);
  const procedureId = `${url}#procedure`;
  const breadcrumbId = `${url}#breadcrumb`;
  const physicians = physicianIds.map((id) => ({ '@id': id }));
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
        inLanguage: 'en',
        lastReviewed: device.lastReviewedAt ?? '2026-12-28',
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        mainEntity: { '@id': procedureId },
        breadcrumb: { '@id': breadcrumbId },
      },
      {
        '@type': imaging ? 'MedicalTest' : 'MedicalProcedure',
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
              description: device.slug === 'ultherapy-prime' && device.hardwareConsole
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
        '@id': breadcrumbId,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Treatments', item: publicSiteUrl('/treatments/') },
          { '@type': 'ListItem', position: 2, name: device.name, item: url },
        ],
      },
      {
        '@type': 'FAQPage',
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

export function buildJournalJsonLd(article: JournalArticle) {
  const url = siteUrl(`/journal/${article.slug}/`);
  return {
    '@context': context,
    '@type': 'BlogPosting',
    ...(url && { '@id': `${url}#article`, url, mainEntityOfPage: url }),
    headline: article.title,
    description: article.excerpt,
    inLanguage: 'en',
    datePublished: article.publishedAt,
    dateModified: article.syncedAt,
    image: siteUrl(article.heroImage),
    citation: article.sourceUrl,
    articleSection: article.categoryLabel,
    author: article.category === 'doctor-column' && article.author === DOCTOR_PROFILES[0].name
      ? { '@type': 'Person', '@id': physicianIds[0], name: article.author }
      : { '@type': 'Organization', name: article.author },
    ...(article.category === 'doctor-column' && {
      identifier: article.naverLogNo
        ? { '@type': 'PropertyValue', propertyID: 'Naver Blog logNo', value: article.naverLogNo }
        : undefined,
      keywords: article.tags,
      about: article.relatedTreatmentSlugs.flatMap((slug) => {
        const treatmentUrl = siteUrl(`/treatments/${slug}/`);
        return treatmentUrl ? [{ '@id': `${treatmentUrl}#procedure` }] : [];
      }),
    }),
    publisher: { '@id': clinicId, '@type': 'MedicalClinic', name: CLINIC_PROFILE.brandName },
  };
}

export function buildDermatologistGuideJsonLd(faqs: { question: string; answer: string }[]) {
  const url = publicSiteUrl('/dermatologist/');
  const physicians = physicianIds.map((id) => ({ '@id': id }));
  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'Why a Board-Certified Dermatologist Matters in Korea | BOMÉ Dermatologic Clinic',
        description:
          'What defines a Korean board-certified dermatologist: 11 years of medical school, internship and dermatology residency, comparison with general practitioners, and official verification via the Association of Korean Dermatologists (akd.or.kr).',
        inLanguage: 'en',
        lastReviewed: '2026-12-29',
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        specialty: dermatology,
        citation: 'https://akd.or.kr/dermatologist',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: publicSiteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'Board-Certified', item: url },
        ],
      },
      {
        '@type': 'FAQPage',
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

export function buildPricingJsonLd(faqs: { question: string; answer: string }[]) {
  const url = publicSiteUrl('/pricing/');
  const catalogId = `${url}#catalog`;
  const physicians = physicianIds.map((id) => ({ '@id': id }));

  return {
    '@context': context,
    '@graph': [
      {
        '@type': 'MedicalWebPage',
        '@id': `${url}#webpage`,
        url,
        name: 'International Fee Schedule (KRW, 10% VAT Included) | BOMÉ Dermatologic Clinic',
        description:
          'Published KRW fee schedule including 10% VAT for international patients at BOMÉ Dermatologic Clinic in Gangnam, Seoul, covering lifting, skin boosters including Laetigen Eye, Botox, fillers and medical skincare.',
        inLanguage: 'en',
        lastReviewed: INTERNATIONAL_PRICING_UPDATED,
        reviewedBy: physicians,
        author: physicians,
        publisher: { '@id': clinicId },
        mainEntity: { '@id': catalogId },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'OfferCatalog',
        '@id': catalogId,
        name: 'BOMÉ Dermatologic Clinic International Fee Schedule',
        url,
        itemListElement: INTERNATIONAL_FEE_CATEGORIES.map((category) => ({
          '@type': 'OfferCatalog',
          name: category.title,
          description: category.summary,
          itemListElement: category.items.map((item) => ({
            '@type': 'Offer',
            name: `${item.name} (${item.unit})`,
            price: String(item.priceKrw),
            priceCurrency: 'KRW',
            availability: 'https://schema.org/InStock',
            url: item.treatmentSlug ? publicSiteUrl(`/treatments/${item.treatmentSlug}/`) : url,
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: item.priceKrw,
              priceCurrency: 'KRW',
              valueAddedTaxIncluded: true,
              unitText: item.unit,
            },
            itemOffered: item.treatmentSlug
              ? { '@id': `${publicSiteUrl(`/treatments/${item.treatmentSlug}/`)}#procedure` }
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
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: publicSiteUrl('/') },
          { '@type': 'ListItem', position: 2, name: 'International Fees', item: url },
        ],
      },
      {
        '@type': 'FAQPage',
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
