import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllJournalArticles } from '@/lib/journal';
import { isNonEnLocale } from '@/i18n/locales';
import JournalArticleView from '@/views/JournalArticleView';
import { buildJournalArticleMetadata } from '@/views/metadata';

type Params = { params: { locale: string; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllJournalArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildJournalArticleMetadata(params.locale, params.slug);
}

export default function LocaleJournalArticlePage({ params }: Params) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <JournalArticleView locale={params.locale} slug={params.slug} />;
}
