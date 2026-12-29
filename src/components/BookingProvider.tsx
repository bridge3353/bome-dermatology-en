'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { TreatmentNavItem } from '@/types/clinic';
import BookingDrawer from './BookingDrawer';

type BookingApi = {
  open: (treatmentSlug?: string) => void;
  close: () => void;
};

const BookingContext = createContext<BookingApi>({ open: () => undefined, close: () => undefined });

export function useBooking(): BookingApi {
  return useContext(BookingContext);
}

export default function BookingProvider({ children, devices }: { children: ReactNode; devices: TreatmentNavItem[] }) {
  const [isOpen, setOpen] = useState(false);
  const [preset, setPreset] = useState<string | undefined>(undefined);

  const open = useCallback((treatmentSlug?: string) => {
    setPreset(treatmentSlug);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const api = useMemo(() => ({ open, close }), [open, close]);

  return (
    <BookingContext.Provider value={api}>
      {children}
      <BookingDrawer open={isOpen} presetSlug={preset} onClose={close} devices={devices} />
    </BookingContext.Provider>
  );
}
