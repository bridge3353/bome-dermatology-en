import type { InternationalFeeCategory, InternationalFeeItem } from '../types/clinic';

export const INTERNATIONAL_PRICING_EFFECTIVE = 'July 2026';
export const INTERNATIONAL_PRICING_UPDATED = '2026-12-30';

export function formatKrw(amount: number): string {
  return `KRW ${amount.toLocaleString('en-US')}`;
}

export const INTERNATIONAL_FEE_CATEGORIES: InternationalFeeCategory[] = [
  {
    id: 'botox-filler',
    title: 'Botox & Filler',
    summary: 'Neuromodulators and hyaluronic acid fillers placed after in-person muscle and contour assessment.',
    items: [
      {
        id: 'coretox-ff-1',
        categoryId: 'botox-filler',
        name: 'Coretox (Korean), Full-Face Botox',
        unit: '1 session',
        priceKrw: 400000,
        href: '/treatments/#care-botox',
      },
      {
        id: 'coretox-ff-2',
        categoryId: 'botox-filler',
        name: 'Coretox (Korean), Full-Face Botox',
        unit: '2 sessions',
        priceKrw: 700000,
        href: '/treatments/#care-botox',
      },
      {
        id: 'xeomin-ff-1',
        categoryId: 'botox-filler',
        name: 'Xeomin (Germany), Full-Face Botox',
        unit: '1 session',
        priceKrw: 500000,
        href: '/treatments/#care-botox',
      },
      {
        id: 'xeomin-ff-2',
        categoryId: 'botox-filler',
        name: 'Xeomin (Germany), Full-Face Botox',
        unit: '2 sessions',
        priceKrw: 850000,
        href: '/treatments/#care-botox',
      },
      {
        id: 'belotero-lip',
        categoryId: 'botox-filler',
        name: 'Lip Filler (Belotero)',
        unit: '1 session',
        priceKrw: 400000,
      },
      {
        id: 'belotero-neck',
        categoryId: 'botox-filler',
        name: 'Neck Wrinkle Filler (Belotero)',
        unit: 'Per line',
        priceKrw: 350000,
      },
    ],
  },
  {
    id: 'laser-lifting',
    title: 'Premium Laser Lifting',
    summary: 'Energy-based lifting, tightening, broadband light and facial muscle systems planned by anatomical depth.',
    items: [
      {
        id: 'ultherapy-prime-100',
        categoryId: 'laser-lifting',
        name: 'Ultherapy PRIME',
        unit: '100 shots',
        priceKrw: 400000,
        treatmentSlug: 'ultherapy-prime',
      },
      {
        id: 'ultherapy-prime-600',
        categoryId: 'laser-lifting',
        name: 'Ultherapy PRIME',
        unit: '600 shots',
        priceKrw: 2000000,
        treatmentSlug: 'ultherapy-prime',
      },
      {
        id: 'ultherapy-prime-1000',
        categoryId: 'laser-lifting',
        name: 'Ultherapy PRIME',
        unit: '1,000 shots',
        priceKrw: 3000000,
        treatmentSlug: 'ultherapy-prime',
      },
      {
        id: 'eye-ultherapy-prime-200',
        categoryId: 'laser-lifting',
        name: 'Eye Ultherapy PRIME',
        unit: '200 shots',
        priceKrw: 700000,
        treatmentSlug: 'ultherapy-prime',
      },
      {
        id: 'thermage-flx-600',
        categoryId: 'laser-lifting',
        name: 'Thermage FLX',
        unit: '600 shots',
        priceKrw: 2500000,
        treatmentSlug: 'thermage-flx',
      },
      {
        id: 'eye-thermage-flx-450',
        categoryId: 'laser-lifting',
        name: 'Eye Thermage FLX',
        unit: '450 shots',
        priceKrw: 1500000,
        treatmentSlug: 'thermage-flx',
      },
      {
        id: 'bbl-hero-2filters',
        categoryId: 'laser-lifting',
        name: 'BBL HERO',
        unit: 'Customized 2 filters',
        priceKrw: 500000,
        treatmentSlug: 'bbl-hero',
      },
      {
        id: 'alltite-200',
        categoryId: 'laser-lifting',
        name: 'Alltite',
        unit: '200 shots',
        priceKrw: 400000,
        treatmentSlug: 'alltite',
      },
      {
        id: 'alltite-400',
        categoryId: 'laser-lifting',
        name: 'Alltite',
        unit: '400 shots',
        priceKrw: 800000,
        treatmentSlug: 'alltite',
      },
      {
        id: 'emface-20min',
        categoryId: 'laser-lifting',
        name: 'EMFACE',
        unit: 'Forehead and both cheeks (20 min)',
        priceKrw: 800000,
        treatmentSlug: 'emface',
      },
    ],
  },
  {
    id: 'skin-booster',
    title: 'Skin Booster',
    summary: 'Injectable collagen, polynucleotide, PDLLA and hyaluronic acid formulations for dermal quality and fine lines.',
    items: [
      {
        id: 'laetigen-eye-1cc',
        categoryId: 'skin-booster',
        name: 'Laetigen Eye',
        unit: '1 cc',
        priceKrw: 250000,
        treatmentSlug: 'laetigen-eye',
        isNew: true,
      },
      {
        id: 'rejuran-healer-2cc',
        categoryId: 'skin-booster',
        name: 'Rejuran Healer',
        unit: '2 cc',
        priceKrw: 300000,
        treatmentSlug: 'emboless-rejuran',
      },
      {
        id: 'rejuran-hb-1cc',
        categoryId: 'skin-booster',
        name: 'Rejuran HB',
        unit: '1 cc',
        priceKrw: 160000,
        treatmentSlug: 'emboless-rejuran',
      },
      {
        id: 'rejuran-hb-3cc',
        categoryId: 'skin-booster',
        name: 'Rejuran HB',
        unit: '3 cc',
        priceKrw: 450000,
        treatmentSlug: 'emboless-rejuran',
      },
      {
        id: 'juvelook-skin-1vial',
        categoryId: 'skin-booster',
        name: 'Juvelook Skin',
        unit: '1 vial, multi-needle injector',
        priceKrw: 600000,
        treatmentSlug: 'juvelook',
      },
      {
        id: 'juvelook-volume-area',
        categoryId: 'skin-booster',
        name: 'Juvelook Volume',
        unit: 'Per area',
        priceKrw: 250000,
        treatmentSlug: 'juvelook',
      },
      {
        id: 'hilowave-2cc',
        categoryId: 'skin-booster',
        name: 'Hilowave',
        unit: '2 cc',
        priceKrw: 550000,
        treatmentSlug: 'hilowave',
      },
      {
        id: 'hilowave-4cc',
        categoryId: 'skin-booster',
        name: 'Hilowave',
        unit: '4 cc',
        priceKrw: 880000,
        treatmentSlug: 'hilowave',
      },
      {
        id: 'juveacell-1syr',
        categoryId: 'skin-booster',
        name: 'Juveacell',
        unit: '1 syringe',
        priceKrw: 680000,
      },
      {
        id: 'belotero-revive-2cc',
        categoryId: 'skin-booster',
        name: 'Belotero Revive',
        unit: '2 cc',
        priceKrw: 750000,
      },
      {
        id: 'hydrating-injection',
        categoryId: 'skin-booster',
        name: 'Hydrating Injection',
        unit: '1 session',
        priceKrw: 150000,
      },
    ],
  },
  {
    id: 'specialized-therapy',
    title: 'Specialized Therapy',
    summary: 'Point-of-care regenerative protocols and customized intravenous antioxidant infusions reviewed by a dermatologist.',
    items: [
      {
        id: 'stem-cell-therapy',
        categoryId: 'specialized-therapy',
        name: 'Stem Cell Therapy',
        unit: 'Scalp, face or IV therapy',
        priceKrw: 3000000,
      },
      {
        id: 'iv-antioxidant',
        categoryId: 'specialized-therapy',
        name: 'Customized IV Antioxidant Therapy',
        unit: '1 infusion',
        priceKrw: 165000,
      },
    ],
  },
  {
    id: 'medical-skincare',
    title: 'Medical Skin Care',
    summary: 'Recovery ultrasound, acoustic wave, oxygen therapy, controlled chemical peels and targeted acne care.',
    items: [
      {
        id: 'ldm',
        categoryId: 'medical-skincare',
        name: 'LDM',
        unit: '1 session',
        priceKrw: 150000,
        treatmentSlug: 'ldm-med',
      },
      {
        id: 'astrodom-oxygen',
        categoryId: 'medical-skincare',
        name: 'Astrodom Facial Oxygen Therapy',
        unit: '1 session',
        priceKrw: 150000,
        treatmentSlug: 'astrodom-oxygen',
      },
      {
        id: 'ole-wave',
        categoryId: 'medical-skincare',
        name: 'Ole Wave',
        unit: '1 session',
        priceKrw: 200000,
        treatmentSlug: 'ole-wave',
      },
      {
        id: 'tiffany',
        categoryId: 'medical-skincare',
        name: 'Tiffany',
        unit: '1 session',
        priceKrw: 150000,
        treatmentSlug: 'tiffany',
      },
      {
        id: 'velvet-therapy',
        categoryId: 'medical-skincare',
        name: 'Velvet Therapy',
        unit: '1 session',
        priceKrw: 150000,
      },
      {
        id: 'obagi-peel',
        categoryId: 'medical-skincare',
        name: 'Obagi Peel',
        unit: '1 session',
        priceKrw: 150000,
      },
      {
        id: 'pink-peel',
        categoryId: 'medical-skincare',
        name: 'Pink Peel',
        unit: '1 session',
        priceKrw: 100000,
      },
      {
        id: 'pumpkin-peel',
        categoryId: 'medical-skincare',
        name: 'Pumpkin Peel',
        unit: '1 session',
        priceKrw: 100000,
      },
      {
        id: 'black-peel',
        categoryId: 'medical-skincare',
        name: 'Black Peel',
        unit: '1 session',
        priceKrw: 100000,
      },
      {
        id: 'acne-treatment',
        categoryId: 'medical-skincare',
        name: 'Acne Treatment',
        unit: '1 session',
        priceKrw: 100000,
        href: '/treatments/#care-inflammation-care',
      },
      {
        id: 'brightening-therapy',
        categoryId: 'medical-skincare',
        name: 'Brightening Therapy',
        unit: '1 session',
        priceKrw: 100000,
      },
      {
        id: 'cryo-therapy',
        categoryId: 'medical-skincare',
        name: 'Cryo Therapy',
        unit: '1 session',
        priceKrw: 60000,
      },
    ],
  },
];

export const ALL_INTERNATIONAL_FEES: InternationalFeeItem[] = INTERNATIONAL_FEE_CATEGORIES.flatMap(
  (category) => category.items,
);

export function getPricingForTreatment(slug: string): InternationalFeeItem[] {
  return ALL_INTERNATIONAL_FEES.filter((item) => item.treatmentSlug === slug);
}

export const PRICING_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Do these international fees include 10% Korean VAT?',
    answer:
      'Yes. Every amount published on this fee schedule is listed in Korean Won (KRW) and already includes 10% value-added tax (VAT). There is no separate surprise surcharge added at checkout for the standard listed items.',
  },
  {
    question: 'Will I receive a written quote before treatment begins?',
    answer:
      'Yes. Following your in-person consultation with Dr. Hyun-jung Kwon or Dr. Soo-yi Choi, the clinic confirms the recommended device or formulation, exact unit or shot count, and total KRW fee in writing before you decide whether to proceed.',
  },
  {
    question: 'How is the shot count chosen for Ultherapy PRIME or Thermage FLX?',
    answer:
      'Shot counts depend on facial surface area, tissue thickness and whether the brow, lower face, under-chin region or eyelids are included. Ultherapy PRIME is listed at 100, 600 and 1,000 shots (plus 200 shots for the eye area), and Thermage FLX at 600 shots (plus 450 shots for the eye tip). Your dermatologist recommends a count only after live assessment.',
  },
  {
    question: 'How is Laetigen Eye priced and dosed?',
    answer:
      'Laetigen Eye (Dmed Type I atelocollagen, 1.0 mL syringe) is listed at KRW 250,000 per 1 cc, 10% VAT included, on the international fee schedule. Suitability for the under-eye or fine-line area is confirmed after evaluating skin thickness, edema tendency and prior injections.',
  },
  {
    question: 'What if a treatment such as CO2 laser, EXION or HydraFacial MD is not on this table?',
    answer:
      'Procedures priced by lesion count, step sequence or custom treatment area, such as CO2 laser removal, BTL EXION, CoolSoniq, Elravie Re2O, Re2O Fine or HydraFacial MD, are quoted individually after examination. Message our concierge with the area of concern for an approximate range.',
  },
  {
    question: 'What currency and documentation are provided for payment?',
    answer:
      'Clinic billing is settled in Korean Won (KRW). Itemized receipts showing the procedures performed and VAT are issued at the desk for your personal records. Confirm your card provider foreign-transaction terms before traveling.',
  },
];
