import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import HomeView from '@/views/HomeView';
import { buildHomeMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildHomeMetadata(params.locale);
}

export default function LocaleHomePage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <HomeView locale={params.locale} />;
}
