'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/cn';
import { to } from '@/lib/lang';
import { useLanguage } from '@/lib/words-context';

import { AccountMenu } from './account-menu';
import { Mark } from './mark';
import { NAV } from './nav';
import { ThemeToggle } from './theme-toggle';

type Props = { user: { name: string; email: string; isGuest: boolean } | null };

const SIGN_IN = [
  { path: '/login', label: 'auth.login.title' },
  { path: '/sign-up', label: 'auth.signUp.title' },
];

/** The bar on top. On a phone its pages open under it, and push the page down. */
export function SiteBar({ user }: Props) {
  const { t, lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const path = usePathname().replace(/^\/\w+/, '') || '/';
  const isHere = (page: string) => (page === '/' ? path === '/' : path.startsWith(page));
  const pages = [...NAV, { path: '/write', label: 'nav.write' }, ...(!user || user.isGuest ? SIGN_IN : [])];
  return (
    <>
      <div className="flex h-13 items-center rounded-[10px] border border-border bg-surface p-1.25 shadow-[0_6px_10px_#7b7b7b08]">
        <Link href={to(lang, '/')} aria-label={t('site.name')} className="shrink-0 rounded-[10px] ring-sky">
          {/* oxlint-disable-next-line nextjs/no-img-element -- already the size it is shown at */}
          <img src="/images/kai.webp" alt="" width={40} height={40} className="size-10 rounded-[10px]" />
        </Link>
        <div className="bar-account ms-2">
          <AccountMenu user={user} />
        </div>
        <nav aria-label={t('site.main')} className="ms-auto me-5 flex gap-6 max-md:hidden">
          {NAV.map(({ path: page, label }) => (
            <Link
              key={page}
              href={to(lang, page)}
              aria-current={isHere(page) ? 'page' : undefined}
              className={cn(
                'rounded-xs border-b-3 border-transparent pt-0.75 text-[16px] leading-4.5 tracking-[-0.5px] text-fg-muted ring-sky transition-colors hover:text-fg',
                isHere(page) && 'border-sky font-medium text-fg',
              )}
            >
              {t(label)}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-label={t('site.menu')}
          aria-expanded={isOpen}
          aria-controls="pages"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            'ms-auto me-1.5 grid size-10 shrink-0 cursor-pointer place-items-center rounded-[10px] ring-sky md:hidden',
            isOpen && 'bg-fg text-surface',
          )}
        >
          <Mark name={isOpen ? 'icon-menu-close' : 'icon-menu'} className="size-5" />
        </button>
        <ThemeToggle />
      </div>
      <nav
        id="pages"
        aria-label={t('site.menu')}
        hidden={!isOpen}
        className="mt-3 animate-in rounded-[10px] border border-border bg-surface px-3 py-0.75 shadow-[0_8px_15px_#0806190f] duration-200 fade-in-0 slide-in-from-top-2 md:hidden"
      >
        <ul className="divide-y divide-border">
          {pages.map(({ path: page, label }) => (
            <li key={page}>
              <Link
                href={to(lang, page)}
                aria-current={isHere(page) ? 'page' : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'block py-1.5 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted ring-sky',
                  isHere(page) && 'font-medium text-fg',
                )}
              >
                {t(label)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
