'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { localizedPath, type LocaleCode } from '@/i18n/locales';
import { formatTemplate, type UiDictionary } from '@/i18n/types';
import enUi from '@/data/locales/en/ui.json';

export interface ClientClinicInfo {
  brandName: string;
  legalName: string;
  addressEnglish: string;
  addressKorean: string;
  subway: string;
  phoneDisplay: string;
  phoneHref: string;
  kakaoUrl: string;
  naverBookingUrl: string;
  koreanSiteUrl: string;
  businessNumber: string;
  hoursNotes: string[];
}

type I18nContextValue = {
  locale: LocaleCode;
  ui: UiDictionary;
  clinic: ClientClinicInfo;
  lPath: (path: string) => string;
  t: (template: string, vars?: Record<string, string | number>) => string;
};

const DEFAULT_CLINIC: ClientClinicInfo = {
  brandName: 'BOMÉ Dermatologic Clinic',
  legalName: '보메피부과의원',
  addressEnglish: '5F, A857 Tower, 857 Nonhyeon-ro, Gangnam-gu, Seoul (Sinsa-dong)',
  addressKorean: '서울특별시 강남구 논현로 857, A857타워 5층 (신사동)',
  subway: 'Apgujeong Station (Line 3), Exit 4 — 1-minute walk',
  phoneDisplay: '+82-2-514-1019',
  phoneHref: 'tel:+82-2-514-1019',
  kakaoUrl: 'http://pf.kakao.com/_dZVRX',
  naverBookingUrl: 'https://map.naver.com/p/entry/place/2012861659',
  koreanSiteUrl: 'https://bomeskin.co.kr/',
  businessNumber: '388-47-01068',
  hoursNotes: ['Reception closes 30 minutes before closing.'],
};

const I18nContext = createContext<I18nContextValue>({
  locale: 'en',
  ui: enUi,
  clinic: DEFAULT_CLINIC,
  lPath: (path) => localizedPath('en', path),
  t: (template, vars) => (vars ? formatTemplate(template, vars) : template),
});

export function useI18n(): I18nContextValue {
  return useContext(I18nContext);
}

export default function I18nProvider({
  locale,
  ui,
  clinic,
  children,
}: {
  locale: LocaleCode;
  ui: UiDictionary;
  clinic: ClientClinicInfo;
  children: ReactNode;
}) {
  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      ui,
      clinic,
      lPath: (path: string) => localizedPath(locale, path),
      t: (template: string, vars?: Record<string, string | number>) =>
        vars ? formatTemplate(template, vars) : template,
    }),
    [locale, ui, clinic],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
