import type { LocaleCode } from './locales';

const WEIGHTS = 'wght@400;500;600';

function googleFonts(...families: string[]): string {
  return `https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap`;
}

const CYRILLIC = [googleFonts(`Noto+Serif:${WEIGHTS}`, `Noto+Sans:${WEIGHTS}`)];

/**
 * Script companions to Cormorant Garamond and Plus Jakarta Sans, which next/font already serves.
 * The matching font stacks live in globals.css under `[data-locale]`.
 */
const LOCALE_FONT_LINKS: Partial<Record<LocaleCode, string[]>> = {
  ko: [googleFonts(`Noto+Serif+KR:${WEIGHTS}`, `Noto+Sans+KR:${WEIGHTS}`)],
  ja: [googleFonts(`Noto+Serif+JP:${WEIGHTS}`, `Noto+Sans+JP:${WEIGHTS}`)],
  'zh-hans': [googleFonts(`Noto+Serif+SC:${WEIGHTS}`, `Noto+Sans+SC:${WEIGHTS}`)],
  'zh-hant': [googleFonts(`Noto+Serif+TC:${WEIGHTS}`, `Noto+Sans+TC:${WEIGHTS}`)],
  th: [googleFonts(`Noto+Serif+Thai:${WEIGHTS}`, `Noto+Sans+Thai:${WEIGHTS}`)],
  ru: CYRILLIC,
  mn: CYRILLIC,
  // Arabic also loads the Latin pair by its public name: the next/font stacks end in local Times/Arial
  // fallbacks that contain Arabic glyphs and would be picked before Amiri and Noto Sans Arabic.
  ar: [
    googleFonts(
      `Cormorant+Garamond:${WEIGHTS}`,
      `Plus+Jakarta+Sans:${WEIGHTS}`,
      'Amiri:wght@400;700',
      `Noto+Sans+Arabic:${WEIGHTS}`,
    ),
  ],
};

/** Google Fonts stylesheet URLs for a locale; empty for the Latin-script editions. */
export function getLocaleFontLinks(locale: LocaleCode): string[] {
  return LOCALE_FONT_LINKS[locale] ?? [];
}
