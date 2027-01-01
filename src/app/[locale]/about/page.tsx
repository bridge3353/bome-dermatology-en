import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import AboutView from '@/views/AboutView';
import { buildStaticPageMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildStaticPageMetadata(params.locale, '/about/');
}

export default function LocaleAboutPage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <AboutView locale={params.locale} />;
}
