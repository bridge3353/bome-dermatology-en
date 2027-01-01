import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isNonEnLocale } from '@/i18n/locales';
import SpecialistView from '@/views/SpecialistView';
import { buildStaticPageMetadata } from '@/views/metadata';

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildStaticPageMetadata(params.locale, '/specialist/');
}

export default function LocaleSpecialistPage({ params }: { params: { locale: string } }) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <SpecialistView locale={params.locale} />;
}
