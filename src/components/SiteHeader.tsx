'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { CLINIC_PROFILE, SIGNATURE_PROTOCOLS } from '@/data/clinic';
import { withBasePath } from '@/lib/assetPath';
import type { TreatmentCategory, TreatmentNavItem } from '@/types/clinic';
import Wordmark from './Wordmark';
import BookButton from './BookButton';
import { useSmoothScroll } from './SmoothScrollProvider';

const NAV = [
  { href: '/about/', label: 'Clinic' },
  { href: '/dermatologist/', label: 'Board-Certified' },
  { href: '/specialist/', label: 'Dermatologists' },
  { href: '/treatments/', label: 'Treatments' },
  { href: '/pricing/', label: 'Fees' },
  { href: '/journal/', label: 'Journal' },
  { href: '/visit/', label: 'Visit' },
];

const CATEGORIES: TreatmentCategory[] = [
  'Lifting & Contour',
  'Skin Quality & Tone',
  'Regenerative & Stem Cell',
  'Diagnostics & Recovery',
];

function buildDeviceGroups(devices: TreatmentNavItem[]) {
  return CATEGORIES.map((category) => ({
    category,
    devices: devices
      .filter((d) => d.category === category)
      .map(({ slug, name, manufacturer, modality, isNew }) => ({
        slug,
        name,
        manufacturer,
        // Non-device modalities carry a quiet italic note so boosters read apart from the hardware.
        note: isNew ? 'New' : modality && modality !== 'Medical Device' ? modality : undefined,
      })),
  }));
}

const CARE_LABELS: Record<string, string> = {
  'co2-laser': 'CO2 Laser',
  botox: 'Botox',
  'inflammation-care': 'Targeted Acne & Inflammation Care',
  hydrafacial: 'HydraFacial MD',
  'medical-skincare': 'Medical-Grade Barrier Skincare',
};
const MEDICAL_CARE = (CLINIC_PROFILE.additionalMedicalCare ?? []).map((c) => ({
  id: c.id,
  label: CARE_LABELS[c.id] ?? c.name,
  href: c.id === 'hydrafacial' ? '/treatments/hydrafacial/' : '/treatments/#medical-care',
  isNew: c.id === 'hydrafacial' || /newly introduced/i.test(c.category),
}));

function ModalityNote({ children }: { children: string }) {
  return <span className="ml-1.5 whitespace-nowrap font-serif text-label italic text-bronze">{children}</span>;
}

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, '');
  return pathname === href || pathname === clean || pathname.startsWith(`${clean}/`);
}

/**
 * A plain bar: wordmark, five links, one action. On the home hero it sits over the photograph
 * in paper colour; anywhere else, or once scrolled, it becomes a solid limestone bar.
 */
export default function SiteHeader({ devices }: { devices: TreatmentNavItem[] }) {
  const deviceGroups = useMemo(() => buildDeviceGroups(devices), [devices]);
  const pathname = usePathname() || '/';
  const isHome = pathname === '/' || pathname === '' || pathname === '/index.html';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useSmoothScroll();
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const megaTriggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  const openMega = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  }, []);
  const onHoverIn = useCallback(
    (e: ReactPointerEvent) => {
      if (e.pointerType === 'mouse') openMega();
    },
    [openMega],
  );
  const onHoverOut = useCallback(
    (e: ReactPointerEvent) => {
      if (e.pointerType === 'mouse') scheduleClose();
    },
    [scheduleClose],
  );
  const closeMega = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(false);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (megaRef.current) megaRef.current.inert = !megaOpen;
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMega();
        megaTriggerRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (megaRef.current?.contains(t) || megaTriggerRef.current?.contains(t)) return;
      closeMega();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [megaOpen, closeMega]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMegaOpen(false);
    setMobileTreatmentsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (drawerRef.current) drawerRef.current.inert = !menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    lenis.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawerRef.current?.querySelector<HTMLElement>('a')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      lenis.start();
    };
  }, [menuOpen, lenis]);

  const overPhoto = isHome && !scrolled && !menuOpen && !megaOpen;
  const tone = overPhoto ? 'text-field-ink' : 'text-ink';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-quiet ${
          overPhoto ? 'bg-transparent' : 'bg-bg'
        } ${tone}`}
      >
        <div className="page-x mx-auto flex h-[var(--header-h)] max-w-page items-center justify-between gap-4 xl:gap-6">
          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
            <Link href="/" className={`shrink-0 ${overPhoto ? 'text-field-ink' : 'text-bronze'}`} aria-label="BOMÉ Dermatologic Clinic, home">
              <Wordmark className="h-8 xl:h-10" />
            </Link>
            <Link
              href="/dermatologist/"
              aria-label="Board-Certified Dermatologist accreditation by the Association of Korean Dermatologists"
              title="피부과 전문의 · Board-Certified Dermatologist"
              className="shrink-0 transition-opacity duration-200 hover:opacity-85"
            >
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt="피부과 전문의 공식 인증 마크"
                width={36}
                height={36}
                className="h-7 w-7 object-contain sm:h-8 sm:w-8 xl:h-9 xl:w-9"
              />
            </Link>
          </div>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-3.5 xl:gap-7">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                if (item.href === '/treatments/') {
                  return (
                    <li key={item.href} onPointerEnter={onHoverIn} onPointerLeave={onHoverOut}>
                      <button
                        ref={megaTriggerRef}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="treatments-menu"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => (megaOpen ? closeMega() : openMega())}
                        className={`flex items-center gap-1.5 whitespace-nowrap text-[14px] font-medium underline-offset-[7px] transition-colors hover:underline xl:gap-2 xl:text-[15px] ${
                          active ? 'underline decoration-2' : ''
                        }`}
                      >
                        {item.label}
                        <span aria-hidden className={`chevron ${megaOpen ? 'rotate-180' : ''}`} />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`whitespace-nowrap text-[14px] font-medium underline-offset-[7px] transition-colors hover:underline xl:text-[15px] ${
                        active ? 'underline decoration-2' : ''
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <BookButton
              variant={overPhoto ? 'paper' : 'ink'}
              className="hidden min-h-[2.75rem] whitespace-nowrap px-4 sm:inline-flex xl:px-5"
            />
            <button
              ref={toggleRef}
              type="button"
              className="flex h-11 items-center gap-3 px-1 text-[15px] font-medium lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? 'Close' : 'Menu'}
              <span aria-hidden className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-quiet ${
                    menuOpen ? 'top-[5px] rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-quiet ${
                    menuOpen ? 'top-[5px] -rotate-45' : 'top-[10px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <div
          id="treatments-menu"
          ref={megaRef}
          aria-hidden={!megaOpen}
          onPointerEnter={onHoverIn}
          onPointerLeave={onHoverOut}
          className={`absolute inset-x-0 top-full hidden bg-bg text-ink transition-[opacity,transform,visibility] duration-300 ease-quiet lg:block ${
            megaOpen ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none -translate-y-2 opacity-0'
          }`}
          data-lenis-prevent
        >
          <div className="page-x mx-auto grid max-h-[calc(100vh-var(--header-h))] max-w-page grid-cols-12 gap-x-8 overflow-y-auto pb-12 pt-10">
            <nav aria-label="Medical devices" className="col-span-8 grid grid-cols-4 gap-x-8">
              {deviceGroups.map((g) => (
                <div key={g.category}>
                  <p className="flex items-baseline gap-2 font-serif text-[1.35rem] leading-tight">
                    {g.category}
                    <span className="tabular font-sans text-label text-muted">{g.devices.length}</span>
                  </p>
                  <ul className={`mt-5 flex flex-col ${g.devices.length > 6 ? 'gap-2' : 'gap-3.5'}`}>
                    {g.devices.map((d) => (
                      <li key={d.slug}>
                        <Link href={`/treatments/${d.slug}/`} onClick={closeMega} className="group block leading-snug">
                          <span className="line-clamp-2 text-[15px] font-medium group-hover:underline group-hover:underline-offset-4">
                            {d.name}
                            {d.note ? <ModalityNote>{d.note}</ModalityNote> : null}
                          </span>
                          <span className="block truncate text-label text-muted">{d.manufacturer}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="col-span-4 grid grid-cols-2 gap-x-8 bg-surface p-7">
              <div>
                <p className="font-serif text-[1.35rem] leading-tight">BOMÉ Signature Protocols</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {SIGNATURE_PROTOCOLS.map((p) => (
                    <li key={p.slug}>
                      <Link href="/treatments/#signature" onClick={closeMega} className="text-[15px] leading-snug hover:underline hover:underline-offset-4">
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-serif text-[1.35rem] leading-tight">Medical Dermatology &amp; Skincare</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {MEDICAL_CARE.map((c) => (
                    <li key={c.id} className="leading-snug">
                      <Link href={c.href} onClick={closeMega} className="text-[15px] hover:underline hover:underline-offset-4">
                        {c.label}
                      </Link>
                      {c.isNew ? <ModalityNote>New</ModalityNote> : null}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/treatments/" onClick={closeMega} className="btn-ink col-span-2 mt-8">
                View all {devices.length} treatments
              </Link>
              <Link
                href="/pricing/"
                onClick={closeMega}
                className="link-quiet col-span-2 mt-4 justify-self-center text-small font-medium text-ink"
              >
                View international fee schedule
              </Link>
            </div>
          </div>
        </div>
      </header>

      {megaOpen ? (
        <div aria-hidden onClick={closeMega} className="fixed inset-0 z-40 hidden bg-ink/25 lg:block" />
      ) : null}

      <div
        id="mobile-drawer"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-bg pt-[var(--header-h)] transition-[opacity,transform,visibility] duration-500 ease-quiet lg:hidden ${
          menuOpen ? 'visible translate-x-0 opacity-100' : 'invisible pointer-events-none translate-x-full opacity-0'
        }`}
        data-lenis-prevent
      >
        <nav aria-label="Mobile" className="page-x flex h-full flex-col justify-between overflow-y-auto pb-10 pt-8">
          <ul className="flex flex-col gap-2">
            {[{ href: '/', label: 'Home' }, ...NAV].map((item) =>
              item.href === '/treatments/' ? (
                <li key={item.href}>
                  <div className="flex items-center justify-between gap-4">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                      className="block py-2 font-serif text-[2.6rem] leading-[1.05] text-ink aria-[current=page]:text-bronze"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={mobileTreatmentsOpen}
                      aria-controls="mobile-treatments"
                      aria-label={mobileTreatmentsOpen ? 'Hide treatment list' : 'Show all treatments'}
                      onClick={() => setMobileTreatmentsOpen((v) => !v)}
                      className="flex h-11 w-11 items-center justify-center text-ink"
                    >
                      <span aria-hidden className={`chevron ${mobileTreatmentsOpen ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                  <div id="mobile-treatments" hidden={!mobileTreatmentsOpen} className="pb-6 pt-3">
                    {deviceGroups.map((g) => (
                      <div key={g.category} className="mb-6">
                        <p className="text-label text-muted">
                          {g.category} · <span className="tabular">{g.devices.length}</span>
                        </p>
                        <ul className="mt-2 flex flex-col">
                          {g.devices.map((d) => (
                            <li key={d.slug}>
                              <Link
                                href={`/treatments/${d.slug}/`}
                                onClick={() => setMenuOpen(false)}
                                className="block py-1.5 text-body font-medium leading-snug text-ink"
                              >
                                {d.name}
                                {d.note ? <ModalityNote>{d.note}</ModalityNote> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="mb-6">
                      <p className="text-label text-muted">
                        Medical Dermatology &amp; Skincare · <span className="tabular">{MEDICAL_CARE.length}</span>
                      </p>
                      <ul className="mt-2 flex flex-col">
                        {MEDICAL_CARE.map((c) => (
                          <li key={c.id}>
                            <Link href={c.href} onClick={() => setMenuOpen(false)} className="block py-1.5 text-body font-medium leading-snug text-ink">
                              {c.label}
                              {c.isNew ? <ModalityNote>New</ModalityNote> : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link href="/treatments/#signature" onClick={() => setMenuOpen(false)} className="link-quiet py-1.5 text-body text-ink">
                      Signature protocols
                    </Link>
                    <Link href="/pricing/" onClick={() => setMenuOpen(false)} className="link-quiet ml-6 py-1.5 text-body text-ink">
                      International fees
                    </Link>
                  </div>
                </li>
              ) : (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(pathname, item.href) && item.href !== '/' ? 'page' : undefined}
                  className="block py-2 font-serif text-[2.6rem] leading-[1.05] text-ink aria-[current=page]:text-bronze"
                >
                  {item.label}
                </Link>
              </li>
              ),
            )}
          </ul>
          <div className="mt-12 flex flex-col gap-5">
            <BookButton className="w-full" />
            <p className="text-small text-muted">
              {CLINIC_PROFILE.subway}
              <br />
              <a href={CLINIC_PROFILE.phoneHref} className="link-quiet text-ink">
                {CLINIC_PROFILE.phoneDisplay}
              </a>
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}
