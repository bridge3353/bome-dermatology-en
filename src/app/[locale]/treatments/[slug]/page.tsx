import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllTreatmentSlugs } from '@/data/treatments';
import { isNonEnLocale } from '@/i18n/locales';
import TreatmentDetailView from '@/views/TreatmentDetailView';
import { buildTreatmentMetadata } from '@/views/metadata';

type Params = { params: { locale: string; slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTreatmentSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildTreatmentMetadata(params.locale, params.slug);
}

export default function LocaleTreatmentDetailPage({ params }: Params) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <TreatmentDetailView locale={params.locale} slug={params.slug} />;
}
