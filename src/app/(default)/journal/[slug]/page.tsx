import type { Metadata } from 'next';
import { getAllJournalArticles } from '@/lib/journal';
import JournalArticleView from '@/views/JournalArticleView';
import { buildJournalArticleMetadata } from '@/views/metadata';

type Params = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllJournalArticles().map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  return buildJournalArticleMetadata('en', params.slug);
}

export default function JournalArticlePage({ params }: Params) {
  return <JournalArticleView locale="en" slug={params.slug} />;
}
