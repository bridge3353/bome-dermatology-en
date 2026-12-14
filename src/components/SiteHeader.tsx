'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CLINIC_PROFILE } from '@/data/clinic';
import Wordmark from './Wordmark';
import BookButton from './BookButton';
import { useSmoothScroll } from './SmoothScrollProvider';

const NAV = [
  { href: '/about/', label: 'Clinic' },
  { href: '/specialist/', label: 'Specialist' },
  { href: '/treatments/', label: 'Treatments' },
  { href: '/journal/', label: 'Journal' },
  { href: '/visit/', label: 'Visit' },
];

function isActive(pathname: string, href: string) {
  const clean = href.replace(/\/$/, '');
  return pathname === href || pathname === clean || pathname.startsWith(`${clean}/`);
}

/**
 * A plain bar: wordmark, five links, one action. On the home hero it sits over the photograph
 * in paper colour; anywhere else, or once scrolled, it becomes a solid limestone bar.
 */
export default function SiteHeader() {
  const pathname = usePathname() || '/';
  const isHome = pathname === '/' || pathname === '' || pathname === '/index.html';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useSmoothScroll();
  const drawerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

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

  const overPhoto = isHome && !scrolled && !menuOpen;
  const tone = overPhoto ? 'text-field-ink' : 'text-ink';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ease-quiet ${
          overPhoto ? 'bg-transparent' : 'bg-bg'
        } ${tone}`}
      >
        {overPhoto ? <div aria-hidden className="scrim-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-40" /> : null}
        <div className="page-x mx-auto flex h-[var(--header-h)] max-w-page items-center justify-between gap-8">
          <Link href="/" className={`shrink-0 ${overPhoto ? 'text-field-ink' : 'text-bronze'}`} aria-label="BOMÉ Dermatologic Clinic, home">
            <Wordmark className="h-9 md:h-10" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {NAV.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`text-[15px] font-medium underline-offset-[7px] transition-colors hover:underline ${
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

          <div className="flex items-center gap-3">
            <BookButton variant={overPhoto ? 'paper' : 'ink'} className="hidden min-h-[2.75rem] px-5 sm:inline-flex" />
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
      </header>

      <div
        id="mobile-drawer"
        ref={drawerRef}
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 bg-bg pt-[var(--header-h)] transition-[opacity,transform] duration-500 ease-quiet lg:hidden ${
          menuOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
        data-lenis-prevent
      >
        <nav aria-label="Mobile" className="page-x flex h-full flex-col justify-between overflow-y-auto pb-10 pt-8">
          <ul className="flex flex-col gap-2">
            {[{ href: '/', label: 'Home' }, ...NAV].map((item) => (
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
            ))}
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
