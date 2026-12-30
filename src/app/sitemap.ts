import type { MetadataRoute } from 'next';
import { getAllTreatmentSlugs } from '../data/treatments';
import { getAllJournalArticles } from '../lib/journal';
import { publicSiteUrl } from '../lib/seo';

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

  return paths.map((path) => ({ url: publicSiteUrl(path) }));
}
