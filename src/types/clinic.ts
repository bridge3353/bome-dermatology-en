export type TreatmentCategory =
  | 'Lifting & Contour'
  | 'Skin Quality & Tone'
  | 'Regenerative & Stem Cell'
  | 'Diagnostics & Recovery';

export type TreatmentModality =
  | 'Medical Device'
  | 'Skin Booster'
  | 'Medical Skincare';

export type JournalCategory =
  | 'doctor-column'
  | 'medical-column'
  | 'device-science'
  | 'barrier-recovery'
  | 'clinic-updates';

export interface ClinicHoursEntry {
  days: string;
  hours: string;
  note?: string;
}

export interface AdditionalMedicalCareItem {
  id: string;
  name: string;
  koreanName: string;
  category: string;
  summary: string;
  clinicalScope: string;
}

export interface ClinicProfile {
  brandName: string;
  legalName: string;
  tagline: string;
  acronymPillars: {
    letter: 'B' | 'O' | 'M' | 'E';
    word: string;
    summary: string;
  }[];
  addressEnglish: string;
  addressKorean: string;
  subway: string;
  parking: string;
  phoneDisplay: string;
  phoneHref: string;
  businessNumber: string;
  kakaoUrl: string;
  naverBookingUrl: string;
  naverMapUrl: string;
  kakaoMapUrl: string;
  koreanSiteUrl: string;
  hours: ClinicHoursEntry[];
  hoursNotes: string[];
  specialistHighlight: {
    statLabel: string;
    headline: string;
    description: string;
    guarantees: string[];
  };
  interiorSpaces: {
    title: string;
    caption: string;
    image: string;
    aspect: 'landscape' | 'portrait';
  }[];
  additionalMedicalCare?: AdditionalMedicalCareItem[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface DoctorProfile {
  name: string;
  koreanName: string;
  credentials: string;
  role: string;
  portraitImage: string;
  signatureImage?: string;
  specialtyFocus?: string;
  headline: string;
  philosophyLead: string;
  greetingParagraphs: string[];
  highlights: string[];
  societies: string[];
  formerRoles?: string[];
  consultationPrinciples: {
    title: string;
    description: string;
  }[];
}

export interface TreatmentDepthSpec {
  label: string;
  targetLayer: string;
  spec: string;
  purpose: string;
}

export type TreatmentNavItem = {
  slug: string;
  name: string;
  manufacturer: string;
  category: TreatmentCategory;
  modality?: TreatmentModality;
  isNew?: boolean;
  image: string;
};

export interface TreatmentDevice {
  slug: string;
  name: string;
  koreanName: string;
  manufacturer: string;
  category: TreatmentCategory;
  modality?: TreatmentModality;
  isNew?: boolean;
  shortTagline: string;
  headlineSummary: string;
  editorialHeadline?: string;
  lastReviewedAt?: string;
  directAnswer?: {
    question: string;
    answer: string;
    quickFacts: { label: string; value: string }[];
  };
  image: string;
  clinicalIllustrations?: {
    anatomyImage?: string;
    anatomyAlt?: string;
    mechanismImage: string;
    mechanismVideo?: string;
    mechanismAlt: string;
    mechanismCaption: string;
  };
  hardwareConsole?: {
    modelName: string;
    clearanceCode: string;
    displaySpec: string;
    imagingDepthMm: number;
    lineLengthMm: number;
  };
  interactiveLayers?: {
    id: string;
    depthLabel: string;
    depthMm?: number;
    frequencyLabel?: string;
    indicatorColor?: string;
    /** Illustrative console value only. Energy and line count vary by treatment plan. */
    sampleEnergy?: string;
    lineLengthMm?: number;
    faceZone?: 'forehead' | 'cheek' | 'submental' | 'full';
    deepSeeNote?: string;
    layerName: string;
    transducer: string;
    topPercent: number;
    targetSummary: string;
    clinicalRationale: string;
    sensationNote: string;
    typicalZone: string;
  }[];
  badgeText?: string;
  sessionTime: string;
  downtime: string;
  anesthesia: string;
  recommendedCycle: string;
  overview: string[];
  targetIndications: {
    title: string;
    description: string;
  }[];
  mechanismTitle: string;
  mechanismSubtitle: string;
  mechanismDescription: string;
  depthOrTipSpecs: TreatmentDepthSpec[];
  advantages: {
    title: string;
    description: string;
  }[];
  comparison?: {
    title: string;
    subtitle: string;
    caption?: string;
    headers: string[];
    rows: string[][];
    bottomLine: string;
  };
  candidacy?: {
    idealFor: { title: string; detail: string }[];
    cautionOrDefer: { title: string; detail: string }[];
  };
  timelineStages?: { phase: string; title: string; description: string }[];
  protocolSteps: {
    title: string;
    description: string;
  }[];
  specialistNote: string;
  synergySlugs: string[];
  postCare: {
    title: string;
    guidance: string;
  }[];
  clinicalEvidence?: {
    reviewedBy: string;
    safetySummary: string;
    limitationsNote: string;
    sources: { label: string; publisher: string; context: string }[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface SignatureProtocol {
  slug: string;
  name: string;
  subtitle: string;
  focusArea: string;
  summary: string;
  duration: string;
  downtime: string;
  includedDeviceSlugs: string[];
  idealFor: string[];
  clinicalRationale: string;
}

export interface JournalComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface JournalSectionImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  comparisonTable?: JournalComparisonTable;
  image?: JournalSectionImage;
  images?: JournalSectionImage[];
}

export interface JournalArticle {
  slug: string;
  title: string;
  koreanTitle: string;
  category: JournalCategory;
  categoryLabel: string;
  publishedAt: string;
  syncedAt: string;
  readTime: string;
  author: string;
  reviewedBy: string;
  sourceType: 'naver-blog' | 'wordpress' | 'clinical-desk';
  sourceLabel: string;
  sourceUrl: string;
  naverLogNo?: string;
  excerpt: string;
  heroImage: string;
  heroVideo?: string;
  summaryHighlights?: {
    label: string;
    text: string;
  }[];
  keyTakeaways: string[];
  sections: JournalSection[];
  faqs?: {
    question: string;
    answer: string;
  }[];
  relatedTreatmentSlugs: string[];
  tags: string[];
}

export type PricingCategoryId =
  | 'botox-filler'
  | 'laser-lifting'
  | 'skin-booster'
  | 'specialized-therapy'
  | 'medical-skincare';

export interface InternationalFeeItem {
  id: string;
  categoryId: PricingCategoryId;
  name: string;
  unit: string;
  priceKrw: number;
  treatmentSlug?: string;
  href?: string;
  isNew?: boolean;
}

export interface InternationalFeeCategory {
  id: PricingCategoryId;
  title: string;
  summary: string;
  items: InternationalFeeItem[];
}

export interface JournalDataBundle {
  manifest: {
    lastSyncedAt: string;
    pipelineVersion: string;
    sourcesConfigured: {
      id: string;
      name: string;
      type: 'naver-blog' | 'wordpress' | 'local-inbox';
      endpoint: string;
      status: string;
    }[];
    syncCommand: string;
  };
  articles: JournalArticle[];
}
