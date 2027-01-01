import fs from 'node:fs';
import path from 'node:path';
import type { LocaleCode } from '@/i18n/locales';
import type { LocalizedSkinLayerText, UiDictionary } from '@/i18n/types';
import { CLINIC_PROFILE, DOCTOR_PROFILES, SIGNATURE_PROTOCOLS } from '@/data/clinic';
import {
  INTERNATIONAL_FEE_CATEGORIES,
  INTERNATIONAL_PRICING_EFFECTIVE,
  INTERNATIONAL_PRICING_UPDATED,
  PRICING_FAQS,
} from '@/data/pricing';
import { TREATMENT_DEVICES } from '@/data/treatments';
import { getJournalBundle } from '@/lib/journal';
import { SKIN_LAYERS, type SkinLayer } from '@/components/home/layers';
import enUi from '@/data/locales/en/ui.json';
import type {
  ClinicProfile,
  DoctorProfile,
  InternationalFeeCategory,
  InternationalFeeItem,
  JournalArticle,
  JournalDataBundle,
  SignatureProtocol,
  TreatmentDevice,
} from '@/types/clinic';

type LocaleFileMap = {
  ui: UiDictionary;
  clinic: {
    clinic: Partial<ClinicProfile>;
    doctors: Partial<DoctorProfile>[];
    protocols: Partial<SignatureProtocol>[];
    skinLayers: LocalizedSkinLayerText[];
  };
  pricing: {
    effectiveLabel: string;
    updatedLabel: string;
    categories: {
      id: string;
      title: string;
      summary: string;
      items: { id: string; name: string; unit: string }[];
    }[];
    faqs: { question: string; answer: string }[];
  };
  journal: {
    articles: Partial<JournalArticle>[];
  };
  treatments: Partial<TreatmentDevice>[];
};

const cache = new Map<LocaleCode, LocaleFileMap>();

function readLocaleJson<T>(locale: LocaleCode, filename: string): T | null {
  const filePath = path.join(process.cwd(), 'src', 'data', 'locales', locale, filename);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
}

function loadLocaleFiles(locale: LocaleCode): LocaleFileMap {
  const hit = cache.get(locale);
  if (hit) return hit;

  if (locale === 'en') {
    const clinicFile = readLocaleJson<LocaleFileMap['clinic']>('en', 'clinic.json');
    const pricingFile = readLocaleJson<LocaleFileMap['pricing']>('en', 'pricing.json');
    const journalFile = readLocaleJson<LocaleFileMap['journal']>('en', 'journal.json');
    const tLift = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>('en', 'treatments-lifting.json');
    const tTone = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>('en', 'treatments-tone.json');
    const tRegen = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>('en', 'treatments-regen.json');

    const bundle: LocaleFileMap = {
      ui: enUi,
      clinic: clinicFile ?? {
        clinic: CLINIC_PROFILE,
        doctors: DOCTOR_PROFILES,
        protocols: SIGNATURE_PROTOCOLS,
        skinLayers: SKIN_LAYERS.map(({ id, label, depth, target, rationale, question }) => ({
          id,
          label,
          depth,
          target,
          rationale,
          question,
        })),
      },
      pricing: pricingFile ?? {
        effectiveLabel: INTERNATIONAL_PRICING_EFFECTIVE,
        updatedLabel: INTERNATIONAL_PRICING_UPDATED,
        categories: INTERNATIONAL_FEE_CATEGORIES.map((c) => ({
          id: c.id,
          title: c.title,
          summary: c.summary,
          items: c.items.map(({ id, name, unit }) => ({ id, name, unit })),
        })),
        faqs: PRICING_FAQS,
      },
      journal: journalFile ?? { articles: getJournalBundle().articles },
      treatments: [
        ...(tLift?.treatments ?? []),
        ...(tTone?.treatments ?? []),
        ...(tRegen?.treatments ?? []),
      ],
    };
    cache.set(locale, bundle);
    return bundle;
  }

  const en = loadLocaleFiles('en');
  const ui = readLocaleJson<UiDictionary>(locale, 'ui.json') ?? en.ui;
  const clinic = readLocaleJson<LocaleFileMap['clinic']>(locale, 'clinic.json') ?? en.clinic;
  const pricing = readLocaleJson<LocaleFileMap['pricing']>(locale, 'pricing.json') ?? en.pricing;
  const journal = readLocaleJson<LocaleFileMap['journal']>(locale, 'journal.json') ?? en.journal;
  const tLift = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>(locale, 'treatments-lifting.json');
  const tTone = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>(locale, 'treatments-tone.json');
  const tRegen = readLocaleJson<{ treatments: Partial<TreatmentDevice>[] }>(locale, 'treatments-regen.json');

  const treatments =
    tLift || tTone || tRegen
      ? [...(tLift?.treatments ?? []), ...(tTone?.treatments ?? []), ...(tRegen?.treatments ?? [])]
      : en.treatments;

  const bundle: LocaleFileMap = { ui, clinic, pricing, journal, treatments };
  cache.set(locale, bundle);
  return bundle;
}

export function getUi(locale: LocaleCode): UiDictionary {
  return loadLocaleFiles(locale).ui;
}

export function getClinicData(locale: LocaleCode): {
  clinic: ClinicProfile;
  doctors: DoctorProfile[];
  protocols: SignatureProtocol[];
  skinLayers: SkinLayer[];
} {
  if (locale === 'en') {
    return {
      clinic: CLINIC_PROFILE,
      doctors: DOCTOR_PROFILES,
      protocols: SIGNATURE_PROTOCOLS,
      skinLayers: SKIN_LAYERS,
    };
  }

  const { clinic: cOver, doctors: dOver, protocols: pOver, skinLayers: lOver } = loadLocaleFiles(locale).clinic;

  const clinic: ClinicProfile = {
    ...CLINIC_PROFILE,
    tagline: cOver.tagline ?? CLINIC_PROFILE.tagline,
    acronymPillars: cOver.acronymPillars ?? CLINIC_PROFILE.acronymPillars,
    addressEnglish: cOver.addressEnglish ?? CLINIC_PROFILE.addressEnglish,
    subway: cOver.subway ?? CLINIC_PROFILE.subway,
    parking: cOver.parking ?? CLINIC_PROFILE.parking,
    hours: cOver.hours ?? CLINIC_PROFILE.hours,
    hoursNotes: cOver.hoursNotes ?? CLINIC_PROFILE.hoursNotes,
    specialistHighlight: cOver.specialistHighlight ?? CLINIC_PROFILE.specialistHighlight,
    interiorSpaces: CLINIC_PROFILE.interiorSpaces.map((space, idx) => {
      const ov = cOver.interiorSpaces?.[idx];
      return ov ? { ...space, title: ov.title ?? space.title, caption: ov.caption ?? space.caption } : space;
    }),
    additionalMedicalCare: CLINIC_PROFILE.additionalMedicalCare?.map((care) => {
      const ov = cOver.additionalMedicalCare?.find((x) => x.id === care.id);
      return ov ? { ...care, ...ov } : care;
    }),
    faqs: cOver.faqs ?? CLINIC_PROFILE.faqs,
  };

  const doctors: DoctorProfile[] = DOCTOR_PROFILES.map((doc, idx) => {
    const ov = dOver?.[idx];
    if (!ov) return doc;
    return {
      ...doc,
      ...ov,
      portraitImage: doc.portraitImage,
      signatureImage: doc.signatureImage,
      koreanName: doc.koreanName,
    };
  });

  const protocols: SignatureProtocol[] = SIGNATURE_PROTOCOLS.map((prot) => {
    const ov = pOver?.find((x) => x.slug === prot.slug);
    if (!ov) return prot;
    return {
      ...prot,
      ...ov,
      includedDeviceSlugs: prot.includedDeviceSlugs,
    };
  });

  const skinLayers: SkinLayer[] = SKIN_LAYERS.map((layer) => {
    const ov = lOver?.find((x) => x.id === layer.id);
    if (!ov) return layer;
    return {
      ...layer,
      label: ov.label,
      depth: ov.depth,
      target: ov.target,
      rationale: ov.rationale,
      question: ov.question,
    };
  });

  return { clinic, doctors, protocols, skinLayers };
}

export function getPricingData(locale: LocaleCode): {
  effectiveLabel: string;
  updatedLabel: string;
  updatedIso: string;
  categories: InternationalFeeCategory[];
  allItems: InternationalFeeItem[];
  faqs: { question: string; answer: string }[];
} {
  if (locale === 'en') {
    const allItems = INTERNATIONAL_FEE_CATEGORIES.flatMap((c) => c.items);
    return {
      effectiveLabel: INTERNATIONAL_PRICING_EFFECTIVE,
      updatedLabel: INTERNATIONAL_PRICING_UPDATED,
      updatedIso: INTERNATIONAL_PRICING_UPDATED,
      categories: INTERNATIONAL_FEE_CATEGORIES,
      allItems,
      faqs: PRICING_FAQS,
    };
  }

  const pOver = loadLocaleFiles(locale).pricing;
  const categories: InternationalFeeCategory[] = INTERNATIONAL_FEE_CATEGORIES.map((cat) => {
    const ovCat = pOver.categories.find((c) => c.id === cat.id);
    if (!ovCat) return cat;
    return {
      ...cat,
      title: ovCat.title,
      summary: ovCat.summary,
      items: cat.items.map((item) => {
        const ovItem = ovCat.items.find((x) => x.id === item.id);
        return ovItem
          ? {
              ...item,
              name: ovItem.name,
              unit: ovItem.unit,
            }
          : item;
      }),
    };
  });

  return {
    effectiveLabel: pOver.effectiveLabel || INTERNATIONAL_PRICING_EFFECTIVE,
    updatedLabel: pOver.updatedLabel || INTERNATIONAL_PRICING_UPDATED,
    updatedIso: INTERNATIONAL_PRICING_UPDATED,
    categories,
    allItems: categories.flatMap((c) => c.items),
    faqs: pOver.faqs ?? PRICING_FAQS,
  };
}

export function getJournalData(locale: LocaleCode): JournalDataBundle {
  const base = getJournalBundle();
  if (locale === 'en') return base;

  const over = loadLocaleFiles(locale).journal;
  const articles: JournalArticle[] = base.articles.map((art) => {
    const ov = over.articles.find((a) => a.slug === art.slug);
    if (!ov) return art;
    return {
      ...art,
      title: ov.title ?? art.title,
      categoryLabel: ov.categoryLabel ?? art.categoryLabel,
      readTime: ov.readTime ?? art.readTime,
      author: ov.author ?? art.author,
      reviewedBy: ov.reviewedBy ?? art.reviewedBy,
      sourceLabel: ov.sourceLabel ?? art.sourceLabel,
      excerpt: ov.excerpt ?? art.excerpt,
      summaryHighlights: ov.summaryHighlights ?? art.summaryHighlights,
      keyTakeaways: ov.keyTakeaways ?? art.keyTakeaways,
      sections: art.sections.map((sec, idx) => {
        const ovSec = ov.sections?.[idx];
        if (!ovSec) return sec;
        return {
          ...sec,
          heading: ovSec.heading ?? sec.heading,
          paragraphs: ovSec.paragraphs ?? sec.paragraphs,
          comparisonTable: ovSec.comparisonTable ?? sec.comparisonTable,
          image: sec.image
            ? {
                ...sec.image,
                alt: ovSec.image?.alt ?? sec.image.alt,
                caption: ovSec.image?.caption ?? sec.image.caption,
              }
            : undefined,
          images: sec.images
            ? sec.images.map((im, imIdx) => ({
                ...im,
                alt: ovSec.images?.[imIdx]?.alt ?? im.alt,
                caption: ovSec.images?.[imIdx]?.caption ?? im.caption,
              }))
            : undefined,
        };
      }),
      faqs: ov.faqs ?? art.faqs,
      tags: ov.tags ?? art.tags,
    };
  });

  return { manifest: base.manifest, articles };
}

export function getTreatmentDevices(locale: LocaleCode): TreatmentDevice[] {
  if (locale === 'en') return TREATMENT_DEVICES;
  const overList = loadLocaleFiles(locale).treatments;
  const bySlug = new Map(overList.map((t) => [t.slug, t]));

  return TREATMENT_DEVICES.map((device) => {
    const ov = bySlug.get(device.slug);
    if (!ov) return device;

    return {
      ...device,
      name: ov.name ?? device.name,
      manufacturer: ov.manufacturer ?? device.manufacturer,
      shortTagline: ov.shortTagline ?? device.shortTagline,
      headlineSummary: ov.headlineSummary ?? device.headlineSummary,
      editorialHeadline: ov.editorialHeadline ?? device.editorialHeadline,
      directAnswer: ov.directAnswer ?? device.directAnswer,
      clinicalIllustrations: device.clinicalIllustrations
        ? {
            ...device.clinicalIllustrations,
            anatomyAlt: ov.clinicalIllustrations?.anatomyAlt ?? device.clinicalIllustrations.anatomyAlt,
            mechanismAlt: ov.clinicalIllustrations?.mechanismAlt ?? device.clinicalIllustrations.mechanismAlt,
            mechanismCaption:
              ov.clinicalIllustrations?.mechanismCaption ?? device.clinicalIllustrations.mechanismCaption,
          }
        : undefined,
      interactiveLayers: device.interactiveLayers
        ? device.interactiveLayers.map((layer) => {
            const ovLayer = ov.interactiveLayers?.find((l) => l.id === layer.id);
            if (!ovLayer) return layer;
            return {
              ...layer,
              depthLabel: ovLayer.depthLabel ?? layer.depthLabel,
              frequencyLabel: ovLayer.frequencyLabel ?? layer.frequencyLabel,
              sampleEnergy: ovLayer.sampleEnergy ?? layer.sampleEnergy,
              deepSeeNote: ovLayer.deepSeeNote ?? layer.deepSeeNote,
              layerName: ovLayer.layerName ?? layer.layerName,
              transducer: ovLayer.transducer ?? layer.transducer,
              targetSummary: ovLayer.targetSummary ?? layer.targetSummary,
              clinicalRationale: ovLayer.clinicalRationale ?? layer.clinicalRationale,
              sensationNote: ovLayer.sensationNote ?? layer.sensationNote,
              typicalZone: ovLayer.typicalZone ?? layer.typicalZone,
            };
          })
        : undefined,
      badgeText: ov.badgeText ?? device.badgeText,
      sessionTime: ov.sessionTime ?? device.sessionTime,
      downtime: ov.downtime ?? device.downtime,
      anesthesia: ov.anesthesia ?? device.anesthesia,
      recommendedCycle: ov.recommendedCycle ?? device.recommendedCycle,
      overview: ov.overview ?? device.overview,
      targetIndications: ov.targetIndications ?? device.targetIndications,
      mechanismTitle: ov.mechanismTitle ?? device.mechanismTitle,
      mechanismSubtitle: ov.mechanismSubtitle ?? device.mechanismSubtitle,
      mechanismDescription: ov.mechanismDescription ?? device.mechanismDescription,
      depthOrTipSpecs: ov.depthOrTipSpecs ?? device.depthOrTipSpecs,
      advantages: ov.advantages ?? device.advantages,
      comparison: ov.comparison ?? device.comparison,
      candidacy: ov.candidacy ?? device.candidacy,
      timelineStages: ov.timelineStages ?? device.timelineStages,
      protocolSteps: ov.protocolSteps ?? device.protocolSteps,
      specialistNote: ov.specialistNote ?? device.specialistNote,
      postCare: ov.postCare ?? device.postCare,
      clinicalEvidence: ov.clinicalEvidence ?? device.clinicalEvidence,
      faqs: ov.faqs ?? device.faqs,
    };
  });
}

export function getTreatmentBySlugLocalized(locale: LocaleCode, slug: string): TreatmentDevice | undefined {
  return getTreatmentDevices(locale).find((d) => d.slug === slug);
}

export function getPricingForTreatmentLocalized(locale: LocaleCode, slug: string): InternationalFeeItem[] {
  return getPricingData(locale).allItems.filter((item) => item.treatmentSlug === slug);
}
