'use client';

import type { ReactNode } from 'react';
import { useBooking } from './BookingProvider';

type Props = {
  children?: ReactNode;
  treatmentSlug?: string;
  variant?: 'ink' | 'paper' | 'link';
  className?: string;
};

/** Opens the consultation inquiry drawer. Keeps the page's one decisive action consistent. */
export default function BookButton({ children = 'Book consultation', treatmentSlug, variant = 'ink', className = '' }: Props) {
  const { open } = useBooking();
  const base =
    variant === 'ink' ? 'btn-ink' : variant === 'paper' ? 'btn-paper' : 'link-quiet text-left font-medium';
  return (
    <button type="button" onClick={() => open(treatmentSlug)} className={`${base} ${className}`} aria-haspopup="dialog">
      {children}
    </button>
  );
}
