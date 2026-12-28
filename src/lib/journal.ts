import bundle from '../data/journal.json';
import type { JournalCategory, JournalDataBundle } from '../types/clinic';

export function getJournalBundle(): JournalDataBundle {
  return bundle as JournalDataBundle;
}

export function getJournalManifest(): JournalDataBundle['manifest'] {
  return getJournalBundle().manifest;
}

export function getAllJournalArticles() {
  return [...getJournalBundle().articles].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getJournalBySlug(slug: string) {
  return getJournalBundle().articles.find((article) => article.slug === slug);
}

export function getJournalsByCategory(category: JournalCategory) {
  return getAllJournalArticles().filter((article) => article.category === category);
}
