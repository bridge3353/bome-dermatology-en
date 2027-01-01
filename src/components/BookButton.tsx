'use client';

import type { ReactNode } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { useBooking } from './BookingProvider';

type Props = {
  children?: ReactNode;
  treatmentSlug?: string;
  variant?: 'ink' | 'paper' | 'link';
  className?: string;
};

/** Opens the consultation inquiry drawer. Keeps the page's one decisive action consistent. */
export default function BookButton({ children, treatmentSlug, variant = 'ink', className = '' }: Props) {
  const { open } = useBooking();
  const { ui } = useI18n();
  const base =
    variant === 'ink' ? 'btn-ink' : variant === 'paper' ? 'btn-paper' : 'link-quiet text-start font-medium';
  return (
    <button type="button" onClick={() => open(treatmentSlug)} className={`${base} ${className}`} aria-haspopup="dialog">
      {children ?? ui.nav.bookCta}
    </button>
  );
}
