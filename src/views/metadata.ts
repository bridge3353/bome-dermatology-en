import type { Metadata } from 'next';
import { LOCALE_META, localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate } from '@/i18n/types';
import { getJournalData, getPricingData, getTreatmentBySlugLocalized, getTreatmentDevices, getUi } from '@/lib/i18nData';
import { buildLocaleAlternates } from '@/lib/seo';
import { withBasePath } from '@/lib/assetPath';

export function buildLayoutMetadata(locale: LocaleCode): Metadata {
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const count = getTreatmentDevices(locale).length;
  const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://bridge3353.github.io';

  return {
    metadataBase: new URL(origin),
    title: {
      default: ui.metadata.defaultTitle,
      template: ui.metadata.titleTemplate,
    },
    description: formatTemplate(ui.metadata.defaultDescription, { count }),
    icons: { icon: withBasePath('/images/brand/favicon.png') },
    openGraph: {
      type: 'website',
      siteName: ui.brand.name,
      locale: meta.ogLocale,
      images: [{ url: withBasePath('/images/clinic/reception-wide.png') }],
    },
  };
}

export function buildHomeMetadata(locale: LocaleCode): Metadata {
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const count = getTreatmentDevices(locale).length;
  return {
    title: { absolute: ui.metadata.defaultTitle },
    description: formatTemplate(ui.metadata.defaultDescription, { count }),
    alternates: buildLocaleAlternates(locale, '/'),
    openGraph: {
      type: 'website',
      siteName: ui.brand.name,
      locale: meta.ogLocale,
      url: localizedPath(locale, '/'),
      images: [{ url: withBasePath('/images/clinic/reception-wide.png') }],
    },
  };
}

export function buildStaticPageMetadata(
  locale: LocaleCode,
  routePath: '/about/' | '/dermatologist/' | '/specialist/' | '/treatments/' | '/pricing/' | '/journal/' | '/visit/',
): Metadata {
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const treatmentCount = getTreatmentDevices(locale).length;
  const feeCount = getPricingData(locale).allItems.length;

  const map: Record<typeof routePath, { title: string; description: string }> = {
    '/about/': {
      title: ui.metadata.aboutTitle,
      description: ui.metadata.aboutDescription,
    },
    '/dermatologist/': {
      title: ui.metadata.dermatologistTitle,
      description: ui.metadata.dermatologistDescription,
    },
    '/specialist/': {
      title: ui.metadata.specialistTitle,
      description: ui.metadata.specialistDescription,
    },
    '/treatments/': {
      title: ui.metadata.treatmentsTitle,
      description: formatTemplate(ui.metadata.treatmentsDescription, { count: treatmentCount }),
    },
    '/pricing/': {
      title: ui.metadata.pricingTitle,
      description: formatTemplate(ui.metadata.pricingDescription, { count: feeCount }),
    },
    '/journal/': {
      title: ui.metadata.journalTitle,
      description: ui.metadata.journalDescription,
    },
    '/visit/': {
      title: ui.metadata.visitTitle,
      description: ui.metadata.visitDescription,
    },
  };

  const entry = map[routePath];
  return {
    title: entry.title,
    description: entry.description,
    alternates: buildLocaleAlternates(locale, routePath),
    openGraph: {
      type: 'website',
      siteName: ui.brand.name,
      locale: meta.ogLocale,
      url: localizedPath(locale, routePath),
      title: entry.title,
      description: entry.description,
    },
  };
}

export function buildTreatmentMetadata(locale: LocaleCode, slug: string): Metadata {
  const device = getTreatmentBySlugLocalized(locale, slug);
  if (!device) return {};
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const title = `${device.name}: ${device.shortTagline}`;
  const description = device.headlineSummary;
  const images = [device.image, device.clinicalIllustrations?.mechanismImage].filter((src): src is string =>
    Boolean(src),
  );
  const routePath = `/treatments/${device.slug}/`;
  return {
    title,
    description,
    alternates: buildLocaleAlternates(locale, routePath),
    openGraph: {
      type: 'website',
      siteName: ui.brand.name,
      locale: meta.ogLocale,
      url: localizedPath(locale, routePath),
      title: device.editorialHeadline ? `${device.name}: ${device.editorialHeadline}` : title,
      description,
      images: images.map((url) => ({ url: withBasePath(url) })),
    },
  };
}

export function buildJournalArticleMetadata(locale: LocaleCode, slug: string): Metadata {
  const article = getJournalData(locale).articles.find((a) => a.slug === slug);
  if (!article) return {};
  const meta = LOCALE_META[locale];
  const ui = getUi(locale);
  const routePath = `/journal/${article.slug}/`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: buildLocaleAlternates(locale, routePath),
    openGraph: {
      type: 'article',
      siteName: ui.brand.name,
      locale: meta.ogLocale,
      url: localizedPath(locale, routePath),
      title: article.title,
      description: article.excerpt,
      images: [{ url: withBasePath(article.heroImage) }],
      publishedTime: article.publishedAt,
    },
  };
}
