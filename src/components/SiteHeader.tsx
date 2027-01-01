'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useI18n } from '@/i18n/I18nProvider';
import { withBasePath } from '@/lib/assetPath';
import type { SignatureProtocol, TreatmentCategory, TreatmentNavItem, AdditionalMedicalCareItem } from '@/types/clinic';
import Wordmark from './Wordmark';
import BookButton from './BookButton';
import LanguageSwitcher from './LanguageSwitcher';
import { useSmoothScroll } from './SmoothScrollProvider';

const CATEGORIES: TreatmentCategory[] = [
  'Lifting & Contour',
  'Skin Quality & Tone',
  'Regenerative & Stem Cell',
  'Diagnostics & Recovery',
];

function buildDeviceGroups(devices: TreatmentNavItem[], ui: ReturnType<typeof useI18n>['ui']) {
  return CATEGORIES.map((category) => ({
    category,
    label: ui.categories[category],
    devices: devices
      .filter((d) => d.category === category)
      .map(({ slug, name, manufacturer, modality, isNew }) => ({
        slug,
        name,
        manufacturer,
        note: isNew
          ? ui.nav.newNote
          : modality && modality !== 'Medical Device'
            ? ui.modalities[modality]
            : undefined,
      })),
  }));
}

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, '');
  return pathname === href || pathname === clean || pathname.startsWith(`${clean}/`);
}

export default function SiteHeader({
  devices,
  protocols,
  additionalMedicalCare,
}: {
  devices: TreatmentNavItem[];
  protocols: SignatureProtocol[];
  additionalMedicalCare: AdditionalMedicalCareItem[];
}) {
  const { locale, ui, clinic, lPath, t } = useI18n();
  const deviceGroups = useMemo(() => buildDeviceGroups(devices, ui), [devices, ui]);
  const pathname = usePathname() || '/';
  const homeHref = lPath('/');
  const homeClean = homeHref === '/' ? '/' : homeHref.replace(/\/$/, '');
  const isHome =
    pathname === homeHref ||
    pathname === homeClean ||
    pathname === `${homeClean}/index.html` ||
    (locale === 'en' && (pathname === '/' || pathname === '' || pathname === '/index.html'));

  const navItems = useMemo(
    () => [
      { route: '/about/', href: lPath('/about/'), label: ui.nav.about },
      { route: '/dermatologist/', href: lPath('/dermatologist/'), label: ui.nav.dermatologist },
      { route: '/specialist/', href: lPath('/specialist/'), label: ui.nav.specialist },
      { route: '/treatments/', href: lPath('/treatments/'), label: ui.nav.treatments },
      { route: '/pricing/', href: lPath('/pricing/'), label: ui.nav.pricing },
      { route: '/journal/', href: lPath('/journal/'), label: ui.nav.journal },
      { route: '/visit/', href: lPath('/visit/'), label: ui.nav.visit },
    ],
    [lPath, ui],
  );

  const medicalCare = useMemo(
    () =>
      additionalMedicalCare.map((c) => ({
        id: c.id,
        label: (ui.nav.careLabels as Record<string, string>)[c.id] ?? c.name,
        href: c.id === 'hydrafacial' ? lPath('/treatments/hydrafacial/') : lPath('/treatments/#medical-care'),
        isNew: c.id === 'hydrafacial' || /newly introduced/i.test(c.category),
      })),
    [additionalMedicalCare, ui, lPath],
  );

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
      const target = e.target as Node;
      if (megaRef.current?.contains(target) || megaTriggerRef.current?.contains(target)) return;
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
        <div className="page-x mx-auto flex h-[var(--header-h)] max-w-page items-center justify-between gap-2 sm:gap-3 2xl:gap-6">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 2xl:gap-3">
            <Link href={homeHref} className={`shrink-0 ${overPhoto ? 'text-field-ink' : 'text-bronze'}`} aria-label={ui.brand.homeAria}>
              <Wordmark className="h-6 sm:h-7 2xl:h-10" />
            </Link>
            <Link
              href={lPath('/dermatologist/')}
              aria-label={ui.brand.badgeAria}
              title={ui.brand.badgeTitle}
              className="shrink-0 transition-opacity duration-200 hover:opacity-85"
            >
              <img
                src={withBasePath('/images/brand/dermatologist-badge.png')}
                alt={ui.brand.badgeAlt}
                width={36}
                height={36}
                className="h-6 w-6 object-contain sm:h-7 sm:w-7 2xl:h-9 2xl:w-9"
              />
            </Link>
          </div>

          <nav aria-label={ui.nav.primaryAria} className="hidden lg:block min-w-0">
            <ul className="flex items-center gap-2.5 xl:gap-3.5 2xl:gap-6">
              {navItems.map((item) => {
                const active = isActive(pathname, item.href);
                if (item.route === '/treatments/') {
                  return (
                    <li key={item.route} onPointerEnter={onHoverIn} onPointerLeave={onHoverOut}>
                      <button
                        ref={megaTriggerRef}
                        type="button"
                        aria-expanded={megaOpen}
                        aria-controls="treatments-menu"
                        aria-current={active ? 'page' : undefined}
                        onClick={() => (megaOpen ? closeMega() : openMega())}
                        className={`flex items-center gap-1 whitespace-nowrap text-[13.5px] font-medium underline-offset-[7px] transition-colors hover:underline xl:text-[14px] 2xl:gap-2 2xl:text-[15px] ${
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
                  <li key={item.route}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`whitespace-nowrap text-[13.5px] font-medium underline-offset-[7px] transition-colors hover:underline xl:text-[14px] 2xl:text-[15px] ${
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 2xl:gap-3">
            <LanguageSwitcher
              currentLocale={locale}
              label={ui.nav.languageLabel}
              ariaLabel={ui.nav.switchLanguageAria}
              overPhoto={overPhoto}
            />
            <BookButton
              variant={overPhoto ? 'paper' : 'ink'}
              className="hidden min-h-[2.75rem] whitespace-nowrap px-3.5 text-[13.5px] sm:inline-flex 2xl:px-5 2xl:text-[15px]"
            />
            <button
              ref={toggleRef}
              type="button"
              className="flex h-11 items-center gap-2 px-1 text-[14px] font-medium sm:gap-3 sm:text-[15px] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? ui.nav.menuClose : ui.nav.menuOpen}
              <span aria-hidden className="relative block h-3 w-6">
                <span
                  className={`absolute start-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-quiet ${
                    menuOpen ? 'top-[5px] rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute start-0 h-[2px] w-6 bg-current transition-transform duration-300 ease-quiet ${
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
          <div className="page-x mx-auto grid max-h-[calc(100vh-var(--header-h))] max-w-page grid-cols-12 gap-x-6 overflow-y-auto pb-12 pt-10 xl:gap-x-8">
            <nav aria-label={ui.nav.treatments} className="col-span-7 min-w-0 grid grid-cols-2 gap-x-5 gap-y-8 xl:col-span-8 xl:grid-cols-4 xl:gap-x-7">
              {deviceGroups.map((g) => (
                <div key={g.category} className="min-w-0">
                  <p className="font-serif text-[1.25rem] leading-tight [overflow-wrap:anywhere] xl:text-[1.35rem]">
                    {g.label}
                    <span className="ms-2 tabular font-sans text-label text-muted">{g.devices.length}</span>
                  </p>
                  <ul className={`mt-5 flex flex-col ${g.devices.length > 6 ? 'gap-2' : 'gap-3.5'}`}>
                    {g.devices.map((d) => (
                      <li key={d.slug} className="min-w-0">
                        <Link href={lPath(`/treatments/${d.slug}/`)} onClick={closeMega} className="group block leading-snug">
                          <span className="block text-[14px] font-medium [overflow-wrap:anywhere] group-hover:underline group-hover:underline-offset-4 xl:text-[15px]">
                            {d.name}
                            {d.note ? <ModalityNote>{d.note}</ModalityNote> : null}
                          </span>
                          <span className="block text-label leading-snug text-muted [overflow-wrap:anywhere]">
                            <bdi>{d.manufacturer}</bdi>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div className="col-span-5 min-w-0 grid content-start grid-cols-1 gap-x-6 gap-y-8 bg-surface p-6 xl:col-span-4 xl:grid-cols-2 xl:p-7">
              <div className="min-w-0">
                <p className="font-serif text-[1.25rem] leading-tight break-words xl:text-[1.35rem]">{ui.nav.signatureProtocols}</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {protocols.map((p) => (
                    <li key={p.slug} className="min-w-0">
                      <Link
                        href={lPath('/treatments/#signature')}
                        onClick={closeMega}
                        className="block text-[14px] leading-snug break-words hover:underline hover:underline-offset-4 xl:text-[15px]"
                      >
                        {p.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0">
                <p className="font-serif text-[1.25rem] leading-tight break-words xl:text-[1.35rem]">{ui.nav.medicalCare}</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {medicalCare.map((c) => (
                    <li key={c.id} className="min-w-0 leading-snug">
                      <Link
                        href={c.href}
                        onClick={closeMega}
                        className="text-[14px] break-words hover:underline hover:underline-offset-4 xl:text-[15px]"
                      >
                        {c.label}
                      </Link>
                      {c.isNew ? <ModalityNote>{ui.nav.newNote}</ModalityNote> : null}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href={lPath('/treatments/')} onClick={closeMega} className="btn-ink col-span-1 mt-2 w-full text-center xl:col-span-2 xl:mt-6">
                {t(ui.nav.viewAllTreatments, { count: devices.length })}
              </Link>
              <Link
                href={lPath('/pricing/')}
                onClick={closeMega}
                className="link-quiet col-span-1 justify-self-center text-small font-medium text-ink xl:col-span-2"
              >
                {ui.nav.viewFees}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {megaOpen ? <div aria-hidden onClick={closeMega} className="fixed inset-0 z-40 hidden bg-ink/25 lg:block" /> : null}

      <div
        id="mobile-drawer"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-bg pt-[var(--header-h)] transition-[opacity,transform,visibility] duration-500 ease-quiet lg:hidden ${
          menuOpen ? 'visible translate-x-0 opacity-100' : 'invisible pointer-events-none translate-x-full opacity-0'
        }`}
        data-lenis-prevent
      >
        <nav aria-label={ui.nav.mobileAria} className="page-x flex h-full flex-col justify-between overflow-y-auto pb-10 pt-8">
          <ul className="flex flex-col gap-2">
            {[{ route: '/', href: homeHref, label: ui.nav.home }, ...navItems].map((item) =>
              item.route === '/treatments/' ? (
                <li key={item.route}>
                  <div className="flex items-center justify-between gap-4">
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={isActive(pathname, item.href) ? 'page' : undefined}
                      className="block py-2 font-serif text-[2.2rem] leading-[1.08] text-ink aria-[current=page]:text-bronze sm:text-[2.6rem]"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={mobileTreatmentsOpen}
                      aria-controls="mobile-treatments"
                      aria-label={mobileTreatmentsOpen ? ui.nav.hideTreatments : ui.nav.showAllTreatments}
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
                          {g.label} · <span className="tabular">{g.devices.length}</span>
                        </p>
                        <ul className="mt-2 flex flex-col">
                          {g.devices.map((d) => (
                            <li key={d.slug}>
                              <Link
                                href={lPath(`/treatments/${d.slug}/`)}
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
                        {ui.nav.medicalCare} · <span className="tabular">{medicalCare.length}</span>
                      </p>
                      <ul className="mt-2 flex flex-col">
                        {medicalCare.map((c) => (
                          <li key={c.id}>
                            <Link
                              href={c.href}
                              onClick={() => setMenuOpen(false)}
                              className="block py-1.5 text-body font-medium leading-snug text-ink"
                            >
                              {c.label}
                              {c.isNew ? <ModalityNote>{ui.nav.newNote}</ModalityNote> : null}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      href={lPath('/treatments/#signature')}
                      onClick={() => setMenuOpen(false)}
                      className="link-quiet py-1.5 text-body text-ink"
                    >
                      {ui.nav.signatureAnchorLabel}
                    </Link>
                    <Link
                      href={lPath('/pricing/')}
                      onClick={() => setMenuOpen(false)}
                      className="link-quiet ms-6 py-1.5 text-body text-ink"
                    >
                      {ui.nav.internationalFeesShort}
                    </Link>
                  </div>
                </li>
              ) : (
                <li key={item.route}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive(pathname, item.href) && item.route !== '/' ? 'page' : undefined}
                    className="block py-2 font-serif text-[2.2rem] leading-[1.08] text-ink aria-[current=page]:text-bronze sm:text-[2.6rem]"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>

          <div className="mt-8 flex flex-col gap-6">
            <LanguageSwitcher
              currentLocale={locale}
              label={ui.nav.languageLabel}
              ariaLabel={ui.nav.switchLanguageAria}
              variant="drawer"
            />
            <BookButton className="w-full" />
            <p className="text-small text-muted">
              {clinic.subway}
              <br />
              <a href={clinic.phoneHref} dir="ltr" className="link-quiet inline-block text-ink">
                {clinic.phoneDisplay}
              </a>
            </p>
          </div>
        </nav>
      </div>
    </>
  );
}

function ModalityNote({ children }: { children: string }) {
  return <span className="ms-1.5 font-serif text-label italic text-bronze [overflow-wrap:anywhere]">{children}</span>;
}
