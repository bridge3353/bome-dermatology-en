import type { TreatmentCategory, TreatmentDevice } from '../types/clinic';
import { ultherapyPrime } from './treatments/ultherapy-prime';
import { LIFTING_DEVICES } from './treatments/lifting';
import { TONE_DIAGNOSTICS_DEVICES } from './treatments/tone-diagnostics';
import { REGENERATIVE_DEVICES } from './treatments/regenerative';

/** Curated display order for the menu, catalogue, device switcher and sitemap. */
const DISPLAY_ORDER = [
  'ultherapy-prime',
  'thermage-flx',
  'bbl-hero',
  'alltite',
  'emface',
  'zimmer-gps3',
  'vectra-h2',
  'dermashine-pro',
  'ldm-med',
  'astrodom-oxygen',
  'tiffany',
  'ole-wave',
  'coolsoniq',
  'exion',
  'hydrafacial',
  'hilowave',
  'hilowave-id',
  're2o',
  're2o-fine',
  'laetigen-eye',
  'emboless-rejuran',
  'juvelook',
];

/** Orders the records by slug. Throws, and so fails the build, on a duplicate, missing or unlisted device. */
function inDisplayOrder(devices: TreatmentDevice[]): TreatmentDevice[] {
  const bySlug = new Map(devices.map((device) => [device.slug, device]));
  if (bySlug.size !== devices.length || new Set(DISPLAY_ORDER).size !== DISPLAY_ORDER.length) {
    throw new Error('Duplicate treatment slug in the data files or DISPLAY_ORDER.');
  }
  const unlisted = devices.filter(({ slug }) => !DISPLAY_ORDER.includes(slug)).map(({ slug }) => slug);
  if (unlisted.length > 0) throw new Error(`Treatments missing from DISPLAY_ORDER: ${unlisted.join(', ')}`);
  return DISPLAY_ORDER.map((slug) => {
    const device = bySlug.get(slug);
    if (!device) throw new Error(`No treatment data for "${slug}".`);
    return device;
  });
}

export const TREATMENT_DEVICES: TreatmentDevice[] = inDisplayOrder([
  ultherapyPrime,
  ...LIFTING_DEVICES,
  ...TONE_DIAGNOSTICS_DEVICES,
  ...REGENERATIVE_DEVICES,
]);

export const TREATMENT_MENU_GROUPS: {
  category: TreatmentCategory;
  slugAnchor: string;
  summary: string;
  devices: { slug: string; name: string; koreanName: string; shortNote: string }[];
}[] = ([
  {
    category: 'Lifting & Contour',
    slugAnchor: 'lifting-contour',
    summary: 'Device options for skin laxity, firmness and facial contour.',
  },
  {
    category: 'Skin Quality & Tone',
    slugAnchor: 'skin-quality-tone',
    summary: 'Light-based treatment and intradermal options for uneven tone, redness and skin quality.',
  },
  {
    category: 'Regenerative & Stem Cell',
    slugAnchor: 'regenerative-stem-cell',
    summary: 'Autologous platelet preparation, dermal matrix and injectable skin boosters.',
  },
  {
    category: 'Diagnostics & Recovery',
    slugAnchor: 'diagnostics-recovery',
    summary: '3D photography and supportive care for sensitive or recovering skin.',
  },
] as const).map((group) => ({
  ...group,
  devices: TREATMENT_DEVICES.filter((device) => device.category === group.category)
    .map(({ slug, name, koreanName, shortTagline }) => ({ slug, name, koreanName, shortNote: shortTagline })),
}));

export function getTreatmentBySlug(slug: string): TreatmentDevice | undefined {
  return TREATMENT_DEVICES.find((device) => device.slug === slug);
}

export function getAllTreatmentSlugs(): string[] {
  return TREATMENT_DEVICES.map(({ slug }) => slug);
}
