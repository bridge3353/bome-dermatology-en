import type { MetadataRoute } from 'next';
import { getAllTreatmentSlugs } from '../data/treatments';
import { getAllJournalArticles } from '../lib/journal';
import { LOCALE_CODES } from '../i18n/locales';
import { buildLocaleAlternates } from '../lib/seo';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/about/',
    '/dermatologist/',
    '/specialist/',
    '/treatments/',
    '/pricing/',
    ...getAllTreatmentSlugs().map((slug) => `/treatments/${slug}/`),
    '/journal/',
    ...getAllJournalArticles().map(({ slug }) => `/journal/${slug}/`),
    '/visit/',
  ];

  return paths.flatMap((path) => LOCALE_CODES.map((locale) => {
    const { canonical, languages } = buildLocaleAlternates(locale, path);
    return { url: canonical, alternates: { languages } };
  }));
}
