import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import JournalListView from '@/views/JournalListView';
import { buildStaticPageMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildStaticPageMetadata(params.locale, '/journal/');
}

export default function LocaleJournalPage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <JournalListView locale={params.locale} />;
}
