import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { LOCALE_CODES, LOCALE_META, localizedPath } from '../src/i18n/locales.ts';
import { CLINIC_PROFILE } from '../src/data/clinic.ts';
import { INTERNATIONAL_FEE_CATEGORIES, INTERNATIONAL_PRICING_UPDATED, formatKrw } from '../src/data/pricing.ts';

const output = process.env.GEO_OUTPUT_DIR || 'public';
const root = 'src/data/locales';
function read(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    throw new Error(`${path}: ${error.message}`, { cause: error });
  }
}
const source = read('src/data/journal.json');
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://bridge3353.github.io';
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '/bome-dermatology-en').replace(/\/$/, '');
mkdirSync(join(output, 'api'), { recursive: true });
function write(file, content) {
  writeFileSync(join(output, file), content.trimEnd() + '\n');
}
function cell(value) {
  return value.replaceAll('|', '\\|').replace(/\s*\n\s*/g, ' ');
}
function lookup(rows, key, value, locale) {
  const row = rows.find(r => r[key] === value);
  if (!row) throw new Error(`${locale}: missing ${key}=${value}`);
  return row;
}

const groups = ['lifting', 'tone', 'regen'];
const count = groups.reduce((n, group) => n + read(join(root, 'en', 'treatments-' + group + '.json')).treatments.length, 0);
function generate(code) {
  const file = name => join(root, code, name + '.json');
  if (code !== 'en' && !['pricing', 'treatments-lifting', 'journal'].every(name => existsSync(file(name)))) {
    if (existsSync(join(root, code))) console.warn(`Skipping incomplete edition: ${code}`);
    return;
  }
  const data = name => read(file(name));
  const ui = existsSync(file('ui')) ? data('ui') : read(join(root, 'en/ui.json'));
  const { clinic, doctors } = existsSync(file('clinic')) ? data('clinic') : read(join(root, 'en/clinic.json'));
  const pricing = data('pricing');
  const suffix = code === 'en' ? '' : '-' + code;
  const path = route => '.' + localizedPath(code, route);
  const { nav, pricingPage: p, brand, metadata } = ui;
  const { procedure, unit, fee } = p.tableHeaders;
  const contact = [
    `- **${nav.about}:** ${brand.name} · ${clinic.addressEnglish}`,
    `- **${nav.specialist}:** ${doctors.map(d => d.name).join(' · ')}`,
    `- **${ui.visitPage.phone}:** ${CLINIC_PROFILE.phoneDisplay}`,
  ];
  const fees = [
    `# ${brand.name}: ${p.heroTitle}`, '',
    `- **${p.effectivePrefix}:** ${pricing.effectiveLabel} (${p.lastUpdatedPrefix}: ${INTERNATIONAL_PRICING_UPDATED})`,
    `- **${p.facts[0].label}:** ${p.facts[0].value}`, ...contact,
    `- **HTML:** [${p.heroTitle}](${path('/pricing/')})`,
    `- **${p.policyTitle}:** ${p.heroLead}`,
  ];
  // Prices and destinations always come from the original records, never translation text.
  for (const category of INTERNATIONAL_FEE_CATEGORIES) {
    const translated = lookup(pricing.categories, 'id', category.id, code);
    fees.push('', '## ' + translated.title, '', `| ${procedure} | ${unit} | ${fee} | ${nav.treatments} |`, '| --- | --- | ---: | --- |');
    for (const item of category.items) {
      const row = lookup(translated.items, 'id', item.id, code);
      const href = item.href || (item.treatmentSlug && `/treatments/${item.treatmentSlug}/`);
      const link = href ? `[${nav.treatments}](${path(href)})` : '-';
      fees.push(`| ${cell(row.name)} | ${cell(row.unit)} | ${formatKrw(item.priceKrw)} | ${link} |`);
    }
  }
  const translations = data('journal').articles;
  const articles = source.articles.map(article => ({
    ...article, ...lookup(translations, 'slug', article.slug, code),
  }));

  const index = [`# ${brand.name}`, '', '> ' + metadata.defaultDescription.replaceAll('{count}', String(count)), '', ...contact, ''];
  for (const key of ['home', 'about', 'dermatologist', 'specialist', 'treatments', 'pricing', 'journal', 'visit']) {
    index.push(`- [${nav[key]}](${path(key === 'home' ? '/' : '/' + key + '/')})`);
  }
  index.push(`- [${p.markdownTableLink}](./pricing${suffix}.md): ${p.facts[0].value}`,
    `- [${nav.journal} JSON](./api/journal-feed${suffix}.json)`, '- [Sitemap](./sitemap.xml)',
    '', '## ' + nav.treatments, '');
  for (const group of groups) {
    const name = 'treatments-' + group;
    if (!existsSync(file(name))) {
      console.warn(`${code}: missing ${name}`);
      continue;
    }
    for (const device of data(name).treatments) {
      index.push(`- [${device.name}](${path('/treatments/' + device.slug + '/')}): ${device.headlineSummary}`);
    }
  }
  index.push('', '## ' + nav.journal, '');
  for (const article of articles) {
    index.push(`- [${article.title}](${path('/journal/' + article.slug + '/')}): ${article.excerpt}`);
  }
  if (code === 'en') {
    index.push('', '## Multilingual Editions', '');
    for (const locale of LOCALE_CODES.slice(1)) {
      index.push(`- [${LOCALE_META[locale].nativeName}](.${localizedPath(locale, '/')}): [AI index](./llms-${locale}.txt) · [Fees](./pricing-${locale}.md)`);
    }
  }
  write(`pricing${suffix}.md`, fees.join('\n'));
  write(`api/journal-feed${suffix}.json`, JSON.stringify({ ...source, articles }, null, 2));
  write(`llms${suffix}.txt`, index.join('\n'));
}
for (const code of LOCALE_CODES) {
  try {
    generate(code);
  } catch (error) {
    console.error(`${code}: ${error.message}`);
    process.exitCode = 1;
  }
}
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${new URL(base + '/sitemap.xml', origin)}`);
