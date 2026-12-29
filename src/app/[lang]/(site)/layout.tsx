import type { ReactNode } from 'react';

import { SiteBar } from '@/components/site-bar';
import { getUser } from '@/server/user';
import { languageOf } from '@/server/words';

export default async function SiteLayout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>;
  children: ReactNode;
}) {
  const { t } = await languageOf(params);
  return (
    <div className="relative isolate min-h-dvh overflow-x-clip">
      <div aria-hidden="true" className="weave weave-start" />
      <div aria-hidden="true" className="weave weave-end" />
      <a href="#main" className="sr-only z-50 bg-surface p-3 ring-sky focus:not-sr-only focus:absolute">
        {t('site.skip')}
      </a>
      <header className="relative z-20 mx-auto w-[min(100%-2rem,40rem)] pt-4 md:pt-5">
        <SiteBar user={await getUser()} />
      </header>
      {children}
    </div>
  );
}
