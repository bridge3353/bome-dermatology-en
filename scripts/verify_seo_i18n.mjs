import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import parser from 'next/dist/compiled/node-html-parser/index.js';
import { LOCALE_CODES, LOCALE_META, localizedPath } from '../src/i18n/locales.ts';

const out = process.argv[2] || 'out';
const read = file => readFileSync(file, 'utf8');
const json = file => JSON.parse(read(file));
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://bridge3353.github.io';
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? '/bome-dermatology-en').replace(/\/$/, '');
const routes = ['/', '/about/', '/dermatologist/', '/specialist/', '/treatments/', '/pricing/', '/journal/', '/visit/'];
for (const group of ['lifting', 'tone', 'regen']) {
  for (const { slug } of json(`src/data/locales/en/treatments-${group}.json`).treatments) routes.push(`/treatments/${slug}/`);
}
for (const { slug } of json('src/data/journal.json').articles) routes.push(`/journal/${slug}/`);
if (new Set(routes).size !== routes.length || routes.length * LOCALE_CODES.length < 481) {
  throw new Error('Duplicate or missing source routes');
}

let failures = 0;
function fail(where, message) {
  if (++failures <= 40) console.error(where, message);
}
function checkLinks(where, links, expected) {
  const actual = new Map(links.map(link => [link.getAttribute('hreflang'), link.getAttribute('href')]));
  const wrong = [...expected].filter(([lang, url]) => actual.get(lang) !== url);
  if (wrong.length || links.length !== expected.size) fail(where, `alternate count=${links.length}, missing or incorrect: ${wrong.map(([lang]) => lang)}`);
}
function languages(value) {
  if (!value || typeof value !== 'object') return [];
  return Object.entries(value).flatMap(([key, child]) => key === 'inLanguage' ? [child] : languages(child));
}
function checkPage(file, meta, url, expected) {
  if (!existsSync(file)) return fail(file, 'missing HTML');
  const doc = parser.parse(read(file));
  const html = doc.querySelector('html');
  if (html?.getAttribute('lang') !== meta.htmlLang || html?.getAttribute('dir') !== meta.dir) fail(file, `expected lang=${meta.htmlLang} dir=${meta.dir}`);
  const canonical = doc.querySelectorAll('link[rel="canonical"]');
  if (canonical.length !== 1 || canonical[0].getAttribute('href') !== url) fail(file, 'expected canonical ' + url);
  checkLinks(file, doc.querySelectorAll('link[rel="alternate"][hreflang]'), expected);
  const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
  if (!scripts.length) fail(file, 'missing JSON-LD');
  for (const script of scripts) {
    try {
      const data = JSON.parse(script.rawText);
      const tags = languages(data);
      if (!data?.['@context'] && !Array.isArray(data)) fail(file, 'missing JSON-LD context');
      if (!tags.length || tags.some(tag => tag !== meta.htmlLang)) fail(file, 'invalid JSON-LD inLanguage: ' + tags);
    } catch (error) {
      fail(file, error.message);
    }
  }
}

const xml = read(join(out, 'sitemap.xml'));
if (!/xmlns:xhtml=["']http:\/\/www\.w3\.org\/1999\/xhtml["']/.test(xml)) fail('sitemap.xml', 'missing XHTML namespace');
const entries = new Map();
for (const [, block] of xml.matchAll(/<url\b[^>]*>([\s\S]*?)<\/url>/g)) {
  const url = block.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1];
  if (!url || entries.has(url)) fail('sitemap.xml', 'invalid or duplicate loc ' + url);
  // Parse XHTML attributes independently of XML indentation and attribute order.
  const links = parser.parse(block.replace(/<xhtml:link\b/g, '<link')).querySelectorAll('link[rel="alternate"]');
  entries.set(url, links);
}
for (const route of routes) {
  const expected = new Map(LOCALE_CODES.map(code => [
    LOCALE_META[code].hreflang, new URL(base + localizedPath(code, route), origin).href,
  ]));
  expected.set('x-default', expected.get('en'));
  for (const code of LOCALE_CODES) {
    const meta = LOCALE_META[code];
    const url = expected.get(meta.hreflang);
    checkPage(join(out, localizedPath(code, route), 'index.html'), meta, url, expected);
    if (!entries.has(url)) fail(url, 'missing sitemap entry');
    else checkLinks('sitemap ' + url, entries.get(url), expected);
    entries.delete(url);
  }
}
for (const url of entries.keys()) fail('sitemap.xml', 'unexpected URL ' + url);
console.log(`${routes.length * LOCALE_CODES.length} expected pages, ${failures} SEO errors`);
if (failures) process.exitCode = 1;
