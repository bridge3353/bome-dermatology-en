import { LOCALE_META, type LocaleCode } from '@/i18n/locales';
import type { UiDictionary } from '@/i18n/types';
import type { JournalCategory } from '@/types/clinic';

export function getJournalFilters(ui: UiDictionary): { id: JournalCategory | 'all'; label: string }[] {
  return [
    { id: 'all', label: ui.journalPage.filters.all },
    { id: 'doctor-column', label: ui.journalPage.filters['doctor-column'] },
    { id: 'medical-column', label: ui.journalPage.filters['medical-column'] },
    { id: 'device-science', label: ui.journalPage.filters['device-science'] },
    { id: 'barrier-recovery', label: ui.journalPage.filters['barrier-recovery'] },
    { id: 'clinic-updates', label: ui.journalPage.filters['clinic-updates'] },
  ];
}

export const JOURNAL_FILTERS: { id: JournalCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'doctor-column', label: "Doctor's Column" },
  { id: 'medical-column', label: 'Medical Columns' },
  { id: 'device-science', label: 'Device Science' },
  { id: 'barrier-recovery', label: 'Skin Barrier & Recovery' },
  { id: 'clinic-updates', label: 'Clinic Updates' },
];

export function formatDate(iso: string, locale: LocaleCode = 'en'): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const intl = LOCALE_META[locale]?.intlLocale ?? 'en-GB';
  return d.toLocaleDateString(intl === 'en-US' ? 'en-GB' : intl, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Seoul',
  });
}

/** The clinic's Korean Naver Blog, curated into one Doctor's Column per day. */
export const NAVER_BLOG_URL = 'https://blog.naver.com/bomeskin';
export const NAVER_SYNC_CADENCE = '1 post/day';

/** Localized Naver editorial covers are portrait posters with set type; landscape slots would crop the headline. */
export function isPortraitCover(a: { heroImage: string; heroVideo?: string }): boolean {
  return !a.heroVideo && (a.heroImage.includes('/hydra/') || a.heroImage.includes('/generated/'));
}
