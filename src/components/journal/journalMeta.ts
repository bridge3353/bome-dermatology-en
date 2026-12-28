import type { JournalCategory } from '@/types/clinic';

export const JOURNAL_FILTERS: { id: JournalCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'doctor-column', label: "Doctor's Column" },
  { id: 'medical-column', label: 'Medical Columns' },
  { id: 'device-science', label: 'Device Science' },
  { id: 'barrier-recovery', label: 'Skin Barrier & Recovery' },
  { id: 'clinic-updates', label: 'Clinic Updates' },
];

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Seoul' });
}

/** The clinic's Korean Naver Blog, curated into one English Doctor's Column per day. */
export const NAVER_BLOG_URL = 'https://blog.naver.com/bomeskin';
export const NAVER_SYNC_CADENCE = '1 post/day';

/** Localized Naver editorial covers are portrait posters with set type; landscape slots would crop the headline. */
export function isPortraitCover(a: { heroImage: string; heroVideo?: string }): boolean {
  return !a.heroVideo && (a.heroImage.includes('/hydra/') || a.heroImage.includes('/generated/'));
}
