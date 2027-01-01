import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { NON_EN_LOCALE_CODES, isNonEnLocale, type LocaleCode } from '@/i18n/locales';
import RootShell from '@/components/RootShell';
import { buildLayoutMetadata } from '@/views/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return NON_EN_LOCALE_CODES.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isNonEnLocale(params.locale)) return {};
  return buildLayoutMetadata(params.locale);
}

export const viewport: Viewport = {
  themeColor: '#F5F2EE',
  width: 'device-width',
  initialScale: 1,
};

export default function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isNonEnLocale(params.locale)) notFound();
  return <RootShell locale={params.locale as LocaleCode}>{children}</RootShell>;
}
