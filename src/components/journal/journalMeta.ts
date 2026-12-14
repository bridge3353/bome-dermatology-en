import type { JournalCategory } from '@/types/clinic';

export const JOURNAL_FILTERS: { id: JournalCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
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
