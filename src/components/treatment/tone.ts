import { LOCALE_META, type LocaleCode } from '@/i18n/locales';

/** Surface rhythm for treatment pages: adjacent bands always differ in tone. */
export type Tone = 'bg' | 'surface' | 'field';

export const toneClass: Record<Tone, string> = {
  bg: 'bg-bg',
  surface: 'bg-surface',
  field: 'bg-field text-field-ink',
};

/** A filled block one tone step away from its band (never a border or shadow). */
export function raisedClass(tone: Tone): string {
  return tone === 'surface' ? 'bg-bg' : 'bg-surface';
}

/**
 * Assigns tones in order. Light bands alternate bg/surface; a dark chapter resets the
 * rhythm so the band after it opens on bg again.
 */
export function assignTones(kinds: ('light' | 'dark')[], first: Tone = 'bg'): Tone[] {
  let previousLight: Tone = first === 'bg' ? 'surface' : 'bg';
  return kinds.map((kind) => {
    if (kind === 'dark') {
      previousLight = 'surface';
      return 'field';
    }
    const tone: Tone = previousLight === 'bg' ? 'surface' : 'bg';
    previousLight = tone;
    return tone;
  });
}

/** Drops paragraphs already shown elsewhere on the page. */
export function uniqueParagraphs(paragraphs: string[], shownElsewhere: (string | undefined)[]): string[] {
  const seen = new Set(shownElsewhere.filter(Boolean).map((p) => p!.trim()));
  return paragraphs.filter((p) => {
    const key = p.trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function formatReviewDate(iso: string, locale: LocaleCode = 'en'): string {
  const date = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return iso;
  const intl = LOCALE_META[locale]?.intlLocale ?? 'en-GB';
  return date.toLocaleDateString(intl === 'en-US' ? 'en-GB' : intl, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
