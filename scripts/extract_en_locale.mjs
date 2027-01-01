import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'src', 'data', 'locales', 'en');
fs.mkdirSync(OUT_DIR, { recursive: true });

const moduleCache = new Map();

function loadTsModule(relPath) {
  const absPath = path.resolve(ROOT, relPath);
  if (moduleCache.has(absPath)) return moduleCache.get(absPath).exports;

  if (absPath.endsWith('.json')) {
    const parsed = JSON.parse(fs.readFileSync(absPath, 'utf8'));
    moduleCache.set(absPath, { exports: parsed });
    return parsed;
  }

  const source = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
      resolveJsonModule: true,
    },
    fileName: absPath,
  });

  const mod = { exports: {} };
  moduleCache.set(absPath, mod);

  const localRequire = (spec) => {
    if (spec.startsWith('@/')) {
      const resolved = resolveTsOrJson(path.join(ROOT, 'src', spec.slice(2)));
      return loadTsModule(path.relative(ROOT, resolved));
    }
    if (spec.startsWith('.')) {
      const resolved = resolveTsOrJson(path.resolve(path.dirname(absPath), spec));
      return loadTsModule(path.relative(ROOT, resolved));
    }
    return require(spec);
  };

  const fn = new vm.Script(
    `(function(exports, require, module, __filename, __dirname) { ${transpiled.outputText}\n})`,
    { filename: absPath },
  );
  fn.runInThisContext()(mod.exports, localRequire, mod, absPath, path.dirname(absPath));
  return mod.exports;
}

function resolveTsOrJson(basePath) {
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    `${basePath}.json`,
    path.join(basePath, 'index.ts'),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  throw new Error(`Cannot resolve module: ${basePath}`);
}

const { CLINIC_PROFILE, DOCTOR_PROFILES, SIGNATURE_PROTOCOLS } = loadTsModule('src/data/clinic.ts');
const {
  INTERNATIONAL_FEE_CATEGORIES,
  INTERNATIONAL_PRICING_EFFECTIVE,
  INTERNATIONAL_PRICING_UPDATED,
  PRICING_FAQS,
} = loadTsModule('src/data/pricing.ts');
const { SKIN_LAYERS } = loadTsModule('src/components/home/layers.ts');
const { TREATMENT_DEVICES } = loadTsModule('src/data/treatments.ts');
const journalBundle = loadTsModule('src/data/journal.json');

// 1. clinic.json
const clinicPayload = {
  clinic: {
    tagline: CLINIC_PROFILE.tagline,
    acronymPillars: CLINIC_PROFILE.acronymPillars,
    addressEnglish: CLINIC_PROFILE.addressEnglish,
    subway: CLINIC_PROFILE.subway,
    parking: CLINIC_PROFILE.parking,
    hours: CLINIC_PROFILE.hours,
    hoursNotes: CLINIC_PROFILE.hoursNotes,
    specialistHighlight: CLINIC_PROFILE.specialistHighlight,
    interiorSpaces: CLINIC_PROFILE.interiorSpaces.map(({ image, title, caption }) => ({
      image,
      title,
      caption,
    })),
    additionalMedicalCare: (CLINIC_PROFILE.additionalMedicalCare ?? []).map(
      ({ id, name, category, summary, clinicalScope }) => ({
        id,
        name,
        category,
        summary,
        clinicalScope,
      }),
    ),
    faqs: CLINIC_PROFILE.faqs,
  },
  doctors: DOCTOR_PROFILES.map((d) => ({
    name: d.name,
    credentials: d.credentials,
    role: d.role,
    ...(d.specialtyFocus ? { specialtyFocus: d.specialtyFocus } : {}),
    headline: d.headline,
    philosophyLead: d.philosophyLead,
    greetingParagraphs: d.greetingParagraphs,
    highlights: d.highlights,
    societies: d.societies,
    ...(d.formerRoles ? { formerRoles: d.formerRoles } : {}),
    consultationPrinciples: d.consultationPrinciples,
  })),
  protocols: SIGNATURE_PROTOCOLS.map((p) => ({
    slug: p.slug,
    name: p.name,
    subtitle: p.subtitle,
    focusArea: p.focusArea,
    summary: p.summary,
    duration: p.duration,
    downtime: p.downtime,
    idealFor: p.idealFor,
    clinicalRationale: p.clinicalRationale,
  })),
  skinLayers: SKIN_LAYERS.map(({ id, label, depth, target, rationale, question }) => ({
    id,
    label,
    depth,
    target,
    rationale,
    question,
  })),
};

// 2. pricing.json
const pricingPayload = {
  effectiveLabel: INTERNATIONAL_PRICING_EFFECTIVE,
  updatedLabel: INTERNATIONAL_PRICING_UPDATED,
  categories: INTERNATIONAL_FEE_CATEGORIES.map((cat) => ({
    id: cat.id,
    title: cat.title,
    summary: cat.summary,
    items: cat.items.map((item) => ({
      id: item.id,
      name: item.name,
      unit: item.unit,
      ...(item.note ? { note: item.note } : {}),
    })),
  })),
  faqs: PRICING_FAQS,
};

// 3. journal.json
const journalPayload = {
  articles: journalBundle.articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    categoryLabel: a.categoryLabel,
    readTime: a.readTime,
    author: a.author,
    reviewedBy: a.reviewedBy,
    sourceLabel: a.sourceLabel,
    excerpt: a.excerpt,
    ...(a.summaryHighlights ? { summaryHighlights: a.summaryHighlights } : {}),
    keyTakeaways: a.keyTakeaways,
    sections: a.sections.map((sec) => ({
      heading: sec.heading,
      paragraphs: sec.paragraphs,
      ...(sec.comparisonTable ? { comparisonTable: sec.comparisonTable } : {}),
      ...(sec.image ? { image: { alt: sec.image.alt, ...(sec.image.caption ? { caption: sec.image.caption } : {}) } } : {}),
      ...(sec.images
        ? { images: sec.images.map((im) => ({ alt: im.alt, ...(im.caption ? { caption: im.caption } : {}) })) }
        : {}),
    })),
    ...(a.faqs ? { faqs: a.faqs } : {}),
    tags: a.tags,
  })),
};

// 4. treatments split into 3 balanced files
function pickTreatment(d) {
  return {
    slug: d.slug,
    name: d.name,
    manufacturer: d.manufacturer,
    shortTagline: d.shortTagline,
    headlineSummary: d.headlineSummary,
    ...(d.editorialHeadline ? { editorialHeadline: d.editorialHeadline } : {}),
    ...(d.directAnswer ? { directAnswer: d.directAnswer } : {}),
    ...(d.clinicalIllustrations
      ? {
          clinicalIllustrations: {
            ...(d.clinicalIllustrations.anatomyAlt ? { anatomyAlt: d.clinicalIllustrations.anatomyAlt } : {}),
            mechanismAlt: d.clinicalIllustrations.mechanismAlt,
            mechanismCaption: d.clinicalIllustrations.mechanismCaption,
          },
        }
      : {}),
    ...(d.interactiveLayers
      ? {
          interactiveLayers: d.interactiveLayers.map((l) => ({
            id: l.id,
            depthLabel: l.depthLabel,
            ...(l.frequencyLabel ? { frequencyLabel: l.frequencyLabel } : {}),
            ...(l.sampleEnergy ? { sampleEnergy: l.sampleEnergy } : {}),
            ...(l.deepSeeNote ? { deepSeeNote: l.deepSeeNote } : {}),
            layerName: l.layerName,
            transducer: l.transducer,
            targetSummary: l.targetSummary,
            clinicalRationale: l.clinicalRationale,
            sensationNote: l.sensationNote,
            typicalZone: l.typicalZone,
          })),
        }
      : {}),
    ...(d.badgeText ? { badgeText: d.badgeText } : {}),
    sessionTime: d.sessionTime,
    downtime: d.downtime,
    anesthesia: d.anesthesia,
    recommendedCycle: d.recommendedCycle,
    overview: d.overview,
    targetIndications: d.targetIndications,
    mechanismTitle: d.mechanismTitle,
    mechanismSubtitle: d.mechanismSubtitle,
    mechanismDescription: d.mechanismDescription,
    depthOrTipSpecs: d.depthOrTipSpecs,
    advantages: d.advantages,
    ...(d.comparison ? { comparison: d.comparison } : {}),
    ...(d.candidacy ? { candidacy: d.candidacy } : {}),
    ...(d.timelineStages ? { timelineStages: d.timelineStages } : {}),
    protocolSteps: d.protocolSteps,
    specialistNote: d.specialistNote,
    postCare: d.postCare,
    ...(d.clinicalEvidence ? { clinicalEvidence: d.clinicalEvidence } : {}),
    faqs: d.faqs,
  };
}

const LIFTING_SLUGS = new Set([
  'ultherapy-prime',
  'thermage-flx',
  'bbl-hero',
  'alltite',
  'emface',
  'ole-wave',
  'coolsoniq',
  'exion',
]);
const TONE_SLUGS = new Set([
  'zimmer-gps3',
  'vectra-h2',
  'dermashine-pro',
  'ldm-med',
  'astrodom-oxygen',
  'tiffany',
  'hydrafacial',
]);
const REGEN_SLUGS = new Set([
  'hilowave',
  'hilowave-id',
  're2o',
  're2o-fine',
  'laetigen-eye',
  'emboless-rejuran',
  'juvelook',
]);

const liftingPayload = { treatments: TREATMENT_DEVICES.filter((d) => LIFTING_SLUGS.has(d.slug)).map(pickTreatment) };
const tonePayload = { treatments: TREATMENT_DEVICES.filter((d) => TONE_SLUGS.has(d.slug)).map(pickTreatment) };
const regenPayload = { treatments: TREATMENT_DEVICES.filter((d) => REGEN_SLUGS.has(d.slug)).map(pickTreatment) };

if (
  liftingPayload.treatments.length + tonePayload.treatments.length + regenPayload.treatments.length !==
  TREATMENT_DEVICES.length
) {
  throw new Error('Treatment partition mismatch!');
}

function writeJson(name, data) {
  const dest = path.join(OUT_DIR, name);
  fs.writeFileSync(dest, JSON.stringify(data, null, 2) + '\n', 'utf8');
  console.log(`Wrote ${path.relative(ROOT, dest)} (${fs.statSync(dest).size} bytes)`);
}

writeJson('clinic.json', clinicPayload);
writeJson('pricing.json', pricingPayload);
writeJson('journal.json', journalPayload);
writeJson('treatments-lifting.json', liftingPayload);
writeJson('treatments-tone.json', tonePayload);
writeJson('treatments-regen.json', regenPayload);
