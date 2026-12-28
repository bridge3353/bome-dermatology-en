import type { TreatmentDevice } from '@/types/clinic';

export type SkinLayerId = 'mapping' | 'epidermis' | 'dermis' | 'smas' | 'muscle';

export type SkinLayer = {
  id: SkinLayerId;
  label: string;
  depth: string;
  target: string;
  rationale: string;
  question: string;
  /** Matched against each device's depth specs, name and mechanism. */
  pattern: RegExp;
  /** Name fragments that always belong to this layer, in case specs are phrased differently. */
  keys: string[];
};

/** Anatomical depths are typical facial ranges, shown as orientation rather than a promise. */
export const SKIN_LAYERS: SkinLayer[] = [
  {
    id: 'mapping',
    label: '3D Mapping',
    depth: 'Surface, whole face',
    target: '3D facial surface mapping',
    rationale:
      'BOMÉ dermatologists read the face as a map first. Three-dimensional imaging separates pigment from redness and shows where volume has shifted, so the energy, depth and number of passes are decided from evidence rather than habit.',
    question: 'What does the skin actually need?',
    pattern: /\b(3d|imaging|mapping|analy[sz]|diagnos)/i,
    keys: ['vectra', 'mapping'],
  },
  {
    id: 'epidermis',
    label: 'Epidermis & Tone',
    depth: 'About 0.05 to 0.2 mm',
    target: 'Pigment and surface tone',
    rationale:
      'The outermost layer holds most visible pigment and surface redness. Light-based treatment is calibrated to skin type and season so tone clears without provoking post-inflammatory darkening, which matters for Asian skin in particular.',
    question: 'Why is my tone uneven?',
    pattern: /\b(epiderm|pigment|melan|tone|vascular|superficial)/i,
    keys: ['bbl', 'tiffany'],
  },
  {
    id: 'dermis',
    label: 'Dermal Matrix',
    depth: 'About 1 to 3 mm',
    target: 'Collagen and fine texture',
    rationale:
      'Firmness and fine texture live in the dermis. Controlled heat or precise micro-delivery asks fibroblasts to rebuild collagen gradually, which is why results here are measured in weeks and months rather than days.',
    question: 'Why does my skin feel thinner?',
    pattern: /\b(dermis|dermal|collagen|reticular|papillary|elastin)/i,
    keys: ['thermage', 'ole', 'dermashine', 'alltite'],
  },
  {
    id: 'smas',
    label: 'SMAS Fascia',
    depth: 'About 3 to 4.5 mm',
    target: 'Deep SMAS structural lifting',
    rationale:
      'Jawline and cheek descent begin beneath the dermis. Focused ultrasound places precise thermal points at the SMAS depth, tightening the support layer without an incision; mapping first keeps those points away from nerves and thin areas.',
    question: 'Why is my jawline softening?',
    pattern: /\b(smas|fascia|subcutaneous|fat layer|deep)/i,
    keys: ['ultherapy'],
  },
  {
    id: 'muscle',
    label: 'Muscle & Recovery',
    depth: 'Below the SMAS',
    target: 'Muscle tone and recovery',
    rationale:
      'Muscle support and a quiet recovery complete the plan. Stimulation can strengthen the muscles that hold facial contour, while oxygen, ultrasound and cooling care calm the barrier so the deeper work settles cleanly.',
    question: 'How do I recover well?',
    pattern: /\b(muscle|recover|lymph|sooth|calm|oxygen|barrier|cool)/i,
    keys: ['emface', 'ldm', 'astrodom', 'zimmer'],
  },
];

function haystack(d: TreatmentDevice): string {
  return [d.name, d.mechanismTitle, d.mechanismSubtitle, ...d.depthOrTipSpecs.map((s) => `${s.targetLayer} ${s.label}`)].join(
    ' ',
  );
}

/** Rank the clinic's real devices for a layer: name keys first, then spec matches. */
export function devicesForLayer(layer: SkinLayer, devices: TreatmentDevice[], limit = 4): TreatmentDevice[] {
  const scored = devices
    .map((d) => {
      const slug = `${d.slug} ${d.name}`.toLowerCase();
      let score = 0;
      if (layer.keys.some((k) => slug.includes(k))) score += 3;
      const specHits = d.depthOrTipSpecs.filter((s) => layer.pattern.test(s.targetLayer)).length;
      score += Math.min(specHits, 2) * 2;
      if (score === 0 && layer.pattern.test(haystack(d))) score += 1;
      return { d, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  // Named devices are the clinical intent; loose text matches only fill a thin layer.
  const keyed = scored.filter((x) => x.score >= 3);
  const chosen = keyed.length >= 2 ? keyed : scored.filter((x) => x.score >= 2);
  return (chosen.length > 0 ? chosen : scored).slice(0, limit).map((x) => x.d);
}
