import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import TreatmentsView from '@/views/TreatmentsView';
import { buildStaticPageMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildStaticPageMetadata(params.locale, '/treatments/');
}

export default function LocaleTreatmentsPage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <TreatmentsView locale={params.locale} />;
}
