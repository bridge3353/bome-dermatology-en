import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const LOCALES_ROOT = path.join(ROOT, 'src', 'data', 'locales');
const EN_DIR = path.join(LOCALES_ROOT, 'en');

const REQUIRED_FILES = [
  'ui.json',
  'clinic.json',
  'pricing.json',
  'journal.json',
  'treatments-lifting.json',
  'treatments-tone.json',
  'treatments-regen.json',
];

const SCRIPT_CHECKS = {
  ko: /[\uAC00-\uD7A3]/,
  ja: /[\u3040-\u30FF\u4E00-\u9FFF]/,
  'zh-hans': /[\u4E00-\u9FFF]/,
  'zh-hant': /[\u4E00-\u9FFF]/,
  mn: /[\u0400-\u04FF]/,
  th: /[\u0E00-\u0E7F]/,
  ru: /[\u0400-\u04FF]/,
  ar: /[\u0600-\u06FF]/,
};

// Keys whose values are IDs, codes, URLs, numbers, or Korean originals intentionally kept identical across locales.
const INVARIANT_KEY_SUFFIXES = [
  '.id',
  '.slug',
  '.letter',
  '.image',
  '.koreanLabel',
  '.sub',
  '.korean',
  '.hours',
  '.step',
  '.depth',
  '.transducer',
  '.shortLabel',
  '.badge',
  '.diagnosticScan',
  '.pipeline',
  '.effectiveLabel',
  '.updatedLabel',
  '.kakao',
  '.naver',
  '.kakaoTitle',
  '.naverTitle',
  '.KakaoTalk',
  '.WhatsApp',
  '.reviewedBy',
  '.publisher',
];

function isInvariantKey(keyPath) {
  if (/\.clinicalEvidence\.sources\[\d+\]\.label$/.test(keyPath)) return true;
  if (/\.doctors\[\d+\]\.name$/.test(keyPath)) return true;
  return INVARIANT_KEY_SUFFIXES.some((suffix) => keyPath.endsWith(suffix));
}

const DESCRIPTIVE_EN_MFG = new Set([
  'Acoustic Shockwave System',
  '16-Resonance Cellular System',
  'Astrodom Medical Oxygen System',
]);

function compareStructure(enNode, targetNode, keyPath, locale, errors, untranslatedWarnings) {
  if (enNode === null || typeof enNode !== 'object') {
    if (typeof targetNode !== typeof enNode) {
      errors.push(`Type mismatch at ${keyPath}: expected ${typeof enNode}, got ${typeof targetNode}`);
      return;
    }
    if (typeof enNode === 'string') {
      if (enNode.trim().length > 0 && targetNode.trim().length === 0) {
        errors.push(`Empty string at ${keyPath}`);
      }
      if (keyPath.startsWith('treatments-') && (/\bKRW\b/.test(targetNode) || /250[.,\s]000/.test(targetNode))) {
        errors.push(`Unexpected price amount in treatment data (${keyPath}): "${targetNode.slice(0, 80)}"`);
      }
      if (locale !== 'en' && keyPath.endsWith('.manufacturer') && DESCRIPTIVE_EN_MFG.has(enNode) && targetNode === enNode) {
        errors.push(`Untranslated descriptive manufacturer (${keyPath}): "${enNode}"`);
      }
      if (
        locale !== 'en' &&
        !isInvariantKey(keyPath) &&
        enNode.length >= 35 &&
        enNode.includes(' ') &&
        targetNode === enNode &&
        !/^(https?:|KRW |BOMÉ |Ultherapy |Thermage |BBL |EMFACE |HydraFacial |Coretox |Xeomin |Lip |Neck )/.test(enNode)
      ) {
        untranslatedWarnings.push(`Possibly untranslated (${keyPath}): "${enNode.slice(0, 60)}..."`);
      }
    }
    return;
  }

  if (Array.isArray(enNode)) {
    if (!Array.isArray(targetNode)) {
      errors.push(`Expected array at ${keyPath}`);
      return;
    }
    if (targetNode.length !== enNode.length) {
      errors.push(`Array length mismatch at ${keyPath}: expected ${enNode.length}, got ${targetNode.length}`);
      return;
    }
    for (let i = 0; i < enNode.length; i++) {
      compareStructure(enNode[i], targetNode[i], `${keyPath}[${i}]`, locale, errors, untranslatedWarnings);
    }
    return;
  }

  if (typeof targetNode !== 'object' || targetNode === null || Array.isArray(targetNode)) {
    errors.push(`Expected object at ${keyPath}`);
    return;
  }

  for (const k of Object.keys(enNode)) {
    if (!(k in targetNode)) {
      errors.push(`Missing key ${keyPath}.${k}`);
    } else {
      compareStructure(enNode[k], targetNode[k], `${keyPath}.${k}`, locale, errors, untranslatedWarnings);
    }
  }
  for (const k of Object.keys(targetNode)) {
    if (!(k in enNode)) {
      errors.push(`Unexpected extra key ${keyPath}.${k}`);
    }
  }
}

function validateLocale(locale) {
  const dir = path.join(LOCALES_ROOT, locale);
  if (!fs.existsSync(dir)) {
    console.error(`[${locale}] FAIL: directory not found at ${dir}`);
    return false;
  }

  const errors = [];
  const warnings = [];
  let combinedText = '';

  for (const file of REQUIRED_FILES) {
    const enPath = path.join(EN_DIR, file);
    const targetPath = path.join(dir, file);
    if (!fs.existsSync(targetPath)) {
      errors.push(`Missing file: ${file}`);
      continue;
    }
    let enJson;
    let targetJson;
    try {
      enJson = JSON.parse(fs.readFileSync(enPath, 'utf8'));
    } catch (e) {
      errors.push(`Invalid EN JSON in ${file}: ${e.message}`);
      continue;
    }
    try {
      const raw = fs.readFileSync(targetPath, 'utf8');
      combinedText += raw;
      targetJson = JSON.parse(raw);
    } catch (e) {
      errors.push(`Invalid JSON in ${file}: ${e.message}`);
      continue;
    }
    compareStructure(enJson, targetJson, file, locale, errors, warnings);
  }

  const scriptRx = SCRIPT_CHECKS[locale];
  if (scriptRx && !scriptRx.test(combinedText)) {
    errors.push(`Target script characters missing for locale "${locale}"`);
  }

  if (errors.length > 0) {
    console.error(`[${locale}] FAIL (${errors.length} errors, ${warnings.length} untranslated warnings):`);
    errors.slice(0, 30).forEach((e) => console.error(`  - ${e}`));
    if (warnings.length > 0) {
      console.error(`  Sample warnings:`);
      warnings.slice(0, 10).forEach((w) => console.error(`    * ${w}`));
    }
    return false;
  }

  if (warnings.length > 15) {
    console.error(`[${locale}] FAIL: ${warnings.length} long strings remained identical to English (threshold <= 15).`);
    warnings.slice(0, 20).forEach((w) => console.error(`  * ${w}`));
    return false;
  }

  console.log(`[${locale}] PASS (0 structural errors, ${warnings.length} minor warnings)`);
  return true;
}

const args = process.argv.slice(2);
const targets =
  args.length > 0
    ? args
    : fs
        .readdirSync(LOCALES_ROOT, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name);

let allOk = true;
for (const locale of targets) {
  if (!validateLocale(locale)) allOk = false;
}

if (!allOk) process.exit(1);
