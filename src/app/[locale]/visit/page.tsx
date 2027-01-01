import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import VisitView from '@/views/VisitView';
import { buildStaticPageMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildStaticPageMetadata(params.locale, '/visit/');
}

export default function LocaleVisitPage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <VisitView locale={params.locale} />;
}
