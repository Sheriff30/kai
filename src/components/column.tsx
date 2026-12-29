import type { ReactNode } from 'react';

import { cn } from '@/lib/cn';

import { SiteFooter } from './site-footer';

/** The page itself: a narrow column between two thin lines that hang from the bar. */
export const Column = ({
  className,
  isWide,
  children,
}: {
  className?: string;
  isWide?: boolean;
  children: ReactNode;
}) => (
  <div className={cn('mx-auto', isWide ? 'w-[min(100%-2rem,76rem)]' : 'column w-[min(100%-2rem,40rem)]')}>
    <main id="main" className={cn('px-3.75 pt-8 md:px-5 md:pt-7', className)}>
      {children}
    </main>
    <div className="px-3.75 md:px-5">
      <SiteFooter />
    </div>
  </div>
);
