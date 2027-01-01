export const LOCALE_CODES = [
  'en',
  'ko',
  'ja',
  'zh-hans',
  'zh-hant',
  'mn',
  'th',
  'id',
  'ru',
  'es',
  'pt',
  'fr',
  'ar',
] as const;

export type LocaleCode = (typeof LOCALE_CODES)[number];

export const NON_EN_LOCALE_CODES = LOCALE_CODES.filter((c): c is Exclude<LocaleCode, 'en'> => c !== 'en');

export interface LocaleMeta {
  code: LocaleCode;
  /** Empty string for English (served at root `/`), or `/${code}` for localized editions. */
  urlPrefix: string;
  /** BCP-47 value for `<html lang>` and JSON-LD `inLanguage`. */
  htmlLang: string;
  /** ISO 639-1 / ISO 15924 tag for `rel="alternate" hreflang`. */
  hreflang: string;
  /** OpenGraph locale code. */
  ogLocale: string;
  /** Writing direction (`rtl` for Arabic, `ltr` for all others). */
  dir: 'ltr' | 'rtl';
  /** Native script label shown in the language switcher. */
  nativeName: string;
  /** Short badge code shown in compact UI triggers. */
  shortLabel: string;
  /** English label for accessibility and metadata. */
  englishName: string;
  /** Intl date formatting locale. */
  intlLocale: string;
}

export const LOCALE_META: Record<LocaleCode, LocaleMeta> = {
  en: {
    code: 'en',
    urlPrefix: '',
    htmlLang: 'en',
    hreflang: 'en',
    ogLocale: 'en_US',
    dir: 'ltr',
    nativeName: 'English',
    shortLabel: 'EN',
    englishName: 'English',
    intlLocale: 'en-US',
  },
  ko: {
    code: 'ko',
    urlPrefix: '/ko',
    htmlLang: 'ko',
    hreflang: 'ko',
    ogLocale: 'ko_KR',
    dir: 'ltr',
    nativeName: '한국어',
    shortLabel: 'KO',
    englishName: 'Korean',
    intlLocale: 'ko-KR',
  },
  ja: {
    code: 'ja',
    urlPrefix: '/ja',
    htmlLang: 'ja',
    hreflang: 'ja',
    ogLocale: 'ja_JP',
    dir: 'ltr',
    nativeName: '日本語',
    shortLabel: 'JA',
    englishName: 'Japanese',
    intlLocale: 'ja-JP',
  },
  'zh-hans': {
    code: 'zh-hans',
    urlPrefix: '/zh-hans',
    htmlLang: 'zh-Hans',
    hreflang: 'zh-Hans',
    ogLocale: 'zh_CN',
    dir: 'ltr',
    nativeName: '简体中文',
    shortLabel: '简中',
    englishName: 'Chinese (Simplified)',
    intlLocale: 'zh-CN',
  },
  'zh-hant': {
    code: 'zh-hant',
    urlPrefix: '/zh-hant',
    htmlLang: 'zh-Hant',
    hreflang: 'zh-Hant',
    ogLocale: 'zh_TW',
    dir: 'ltr',
    nativeName: '繁體中文',
    shortLabel: '繁中',
    englishName: 'Chinese (Traditional)',
    intlLocale: 'zh-TW',
  },
  mn: {
    code: 'mn',
    urlPrefix: '/mn',
    htmlLang: 'mn',
    hreflang: 'mn',
    ogLocale: 'mn_MN',
    dir: 'ltr',
    nativeName: 'Монгол',
    shortLabel: 'MN',
    englishName: 'Mongolian',
    intlLocale: 'mn-MN',
  },
  th: {
    code: 'th',
    urlPrefix: '/th',
    htmlLang: 'th',
    hreflang: 'th',
    ogLocale: 'th_TH',
    dir: 'ltr',
    nativeName: 'ภาษาไทย',
    shortLabel: 'TH',
    englishName: 'Thai',
    intlLocale: 'th-TH',
  },
  id: {
    code: 'id',
    urlPrefix: '/id',
    htmlLang: 'id',
    hreflang: 'id',
    ogLocale: 'id_ID',
    dir: 'ltr',
    nativeName: 'Bahasa Indonesia',
    shortLabel: 'ID',
    englishName: 'Indonesian',
    intlLocale: 'id-ID',
  },
  ru: {
    code: 'ru',
    urlPrefix: '/ru',
    htmlLang: 'ru',
    hreflang: 'ru',
    ogLocale: 'ru_RU',
    dir: 'ltr',
    nativeName: 'Русский',
    shortLabel: 'RU',
    englishName: 'Russian',
    intlLocale: 'ru-RU',
  },
  es: {
    code: 'es',
    urlPrefix: '/es',
    htmlLang: 'es',
    hreflang: 'es',
    ogLocale: 'es_ES',
    dir: 'ltr',
    nativeName: 'Español',
    shortLabel: 'ES',
    englishName: 'Spanish',
    intlLocale: 'es-ES',
  },
  pt: {
    code: 'pt',
    urlPrefix: '/pt',
    htmlLang: 'pt',
    hreflang: 'pt',
    ogLocale: 'pt_BR',
    dir: 'ltr',
    nativeName: 'Português',
    shortLabel: 'PT',
    englishName: 'Portuguese',
    intlLocale: 'pt-BR',
  },
  fr: {
    code: 'fr',
    urlPrefix: '/fr',
    htmlLang: 'fr',
    hreflang: 'fr',
    ogLocale: 'fr_FR',
    dir: 'ltr',
    nativeName: 'Français',
    shortLabel: 'FR',
    englishName: 'French',
    intlLocale: 'fr-FR',
  },
  ar: {
    code: 'ar',
    urlPrefix: '/ar',
    htmlLang: 'ar',
    hreflang: 'ar',
    ogLocale: 'ar_AE',
    dir: 'rtl',
    nativeName: 'العربية',
    shortLabel: 'AR',
    englishName: 'Arabic',
    intlLocale: 'ar-AE',
  },
};

export function isLocaleCode(value: string): value is LocaleCode {
  return (LOCALE_CODES as readonly string[]).includes(value);
}

export function isNonEnLocale(value: string): value is Exclude<LocaleCode, 'en'> {
  return isLocaleCode(value) && value !== 'en';
}

export function normalizePath(path: string): string {
  if (!path || path === '/') return '/';
  const [cleanPath, hash] = path.split('#');
  const withLead = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
  const withTrail = withLead.endsWith('/') ? withLead : `${withLead}/`;
  return hash ? `${withTrail}#${hash}` : withTrail;
}

/**
 * Converts a canonical unlocalized route (e.g. `/about/`, `/treatments/ultherapy-prime/`)
 * into its locale-specific App Router path (`/about/` for `en`, `/ko/about/` for `ko`).
 */
export function localizedPath(locale: LocaleCode, path: string): string {
  if (!path) return LOCALE_META[locale].urlPrefix ? `${LOCALE_META[locale].urlPrefix}/` : '/';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('tel:') || path.startsWith('mailto:')) {
    return path;
  }
  if (path.startsWith('#')) return path;
  const normalized = normalizePath(path);
  const prefix = LOCALE_META[locale].urlPrefix;
  if (!prefix) return normalized;
  return normalized === '/' ? `${prefix}/` : `${prefix}${normalized}`;
}

/**
 * Extracts `{ locale, routePath }` from a browser pathname (stripping any `NEXT_PUBLIC_BASE_PATH`).
 */
export function parseLocaleFromPathname(pathname: string, basePath = ''): { locale: LocaleCode; routePath: string } {
  let path = pathname || '/';
  if (basePath && path.startsWith(basePath)) {
    path = path.slice(basePath.length) || '/';
  }
  const seg = path.split('/').filter(Boolean)[0];
  if (seg && isNonEnLocale(seg)) {
    const rest = path.slice(`/${seg}`.length) || '/';
    return { locale: seg, routePath: normalizePath(rest) };
  }
  return { locale: 'en', routePath: normalizePath(path) };
}
