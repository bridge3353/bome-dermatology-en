'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Globe } from 'lucide-react';
import { LOCALE_CODES, LOCALE_META, localizedPath, parseLocaleFromPathname, type LocaleCode } from '@/i18n/locales';

const MENU_LOCALES = LOCALE_CODES.filter((code) => code !== 'ko');

export interface LanguageSwitcherProps {
  currentLocale: LocaleCode;
  /** Visible heading of the drawer and footer lists. */
  label?: string;
  /** Accessible name of the header button and its menu, or of the list. Defaults to `label`. */
  ariaLabel?: string;
  variant?: 'header' | 'drawer' | 'footer';
  /** Header only: paper-coloured trigger while the bar sits over the hero photograph. */
  overPhoto?: boolean;
}

/** Links the current page to its counterpart in each of the thirteen editions. */
export default function LanguageSwitcher({
  currentLocale,
  label = 'Language',
  ariaLabel = label,
  variant = 'header',
  overPhoto = false,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || '/';
  const { routePath } = parseLocaleFromPathname(pathname, process.env.NEXT_PUBLIC_BASE_PATH || '');

  if (variant === 'header') {
    return (
      <HeaderMenu currentLocale={currentLocale} routePath={routePath} ariaLabel={ariaLabel} overPhoto={overPhoto} />
    );
  }

  const isDrawer = variant === 'drawer';
  return (
    <div role="group" aria-label={ariaLabel}>
      <p className={`text-label ${isDrawer ? 'text-muted' : 'text-field-ink/75'}`}>{label}</p>
      <ul className={isDrawer ? 'mt-2 grid grid-cols-2 gap-x-6 sm:grid-cols-3' : 'mt-2 flex flex-wrap gap-x-7'}>
        {MENU_LOCALES.map((code) => {
          const current = code === currentLocale;
          return (
            <li key={code} className="flex">
              <Link
                {...localeLinkProps(code, routePath, current)}
                className={`inline-flex min-h-[44px] items-center underline-offset-[6px] hover:underline ${
                  isDrawer ? 'text-body font-medium text-ink aria-[current=true]:text-bronze' : 'text-small text-field-ink'
                } ${current ? 'underline decoration-2' : ''}`}
              >
                {LOCALE_META[code].nativeName}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function localeLinkProps(code: LocaleCode, routePath: string, current: boolean) {
  const meta = LOCALE_META[code];
  return {
    href: localizedPath(code, routePath),
    lang: meta.htmlLang,
    dir: meta.dir,
    hrefLang: meta.hreflang,
    'aria-current': current ? ('true' as const) : undefined,
    prefetch: false,
  };
}

function HeaderMenu({
  currentLocale,
  routePath,
  ariaLabel,
  overPhoto,
}: {
  currentLocale: LocaleCode;
  routePath: string;
  ariaLabel: string;
  overPhoto: boolean;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuId = useId();
  const current = LOCALE_META[currentLocale];

  useEffect(() => setOpen(false), [routePath, currentLocale]);

  useEffect(() => {
    if (!open) return;
    menuRef.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  const onMenuKeyDown = (e: ReactKeyboardEvent) => {
    if (e.key === 'Tab') {
      // Hand focus back first, so Tab continues from the trigger.
      triggerRef.current?.focus();
      setOpen(false);
      return;
    }
    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    const index = items.indexOf(document.activeElement as HTMLElement);
    const targets: Record<string, number> = {
      ArrowDown: (index + 1) % items.length,
      ArrowUp: (index - 1 + items.length) % items.length,
      Home: 0,
      End: items.length - 1,
    };
    const next = targets[e.key];
    if (next === undefined) return;
    e.preventDefault();
    items[next]?.focus();
  };

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${ariaLabel}: ${current.shortLabel}, ${current.nativeName}`}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={`flex h-11 min-w-[44px] items-center justify-center gap-1.5 whitespace-nowrap px-1 text-[14px] font-medium underline-offset-[7px] transition-colors hover:underline sm:gap-2 xl:text-[15px] ${
          overPhoto ? 'text-field-ink' : 'text-ink'
        }`}
      >
        <Globe aria-hidden size={16} strokeWidth={1.75} className="hidden shrink-0 sm:block lg:hidden xl:block" />
        {current.shortLabel}
        <span aria-hidden className={`chevron ${open ? 'rotate-180' : ''}`} />
      </button>

      <ul
        id={menuId}
        ref={menuRef}
        role="menu"
        aria-label={ariaLabel}
        onKeyDown={onMenuKeyDown}
        data-lenis-prevent
        className={`absolute end-0 top-full z-10 mt-2 grid max-h-[calc(100svh-var(--header-h)-1rem)] w-56 grid-cols-1 gap-x-6 overflow-y-auto rounded-[2px] bg-surface px-5 py-3 text-ink duration-200 ease-quiet lg:w-[27rem] lg:grid-cols-2 lg:px-6 lg:py-4 ${
          open
            ? 'visible translate-y-0 opacity-100 transition-[opacity,transform]'
            : 'pointer-events-none invisible -translate-y-1 opacity-0 transition-[opacity,transform,visibility]'
        }`}
      >
        {MENU_LOCALES.map((code) => {
          const meta = LOCALE_META[code];
          return (
            <li key={code} role="none">
              <Link
                {...localeLinkProps(code, routePath, code === currentLocale)}
                role="menuitem"
                tabIndex={-1}
                onClick={() => setOpen(false)}
                // A link whose script runs against the page is reversed back, so the two columns stay aligned.
                className={`group flex min-h-[44px] items-center gap-3 text-[15px] font-medium outline-offset-[-2px] aria-[current=true]:text-bronze ${
                  meta.dir === current.dir ? '' : 'flex-row-reverse'
                }`}
              >
                <span aria-hidden dir={current.dir} className="w-9 shrink-0 text-label text-muted">
                  {meta.shortLabel}
                </span>
                <span className="whitespace-nowrap underline-offset-[6px] group-hover:underline group-aria-[current=true]:underline">
                  {meta.nativeName}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
