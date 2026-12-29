'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

import { to } from '@/lib/lang';
import { useLanguage } from '@/lib/words-context';
import { Spinner } from '@/ui';

const PAUSE = 300;

/** Searches while somebody types, and puts what they look for in the page's address. */
export function ArticleSearch({ query }: { query: string }) {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [typed, setTyped] = useState(query);
  const [isLooking, look] = useTransition();
  const last = useRef(query);
  useEffect(() => {
    const wanted = typed.trim();
    if (wanted === last.current) return;
    const timer = setTimeout(() => {
      last.current = wanted;
      look(() => router.replace(to(lang, `/blog${wanted && `?q=${encodeURIComponent(wanted)}`}`), { scroll: false }));
    }, PAUSE);
    return () => clearTimeout(timer);
  }, [typed, router, lang]);
  return (
    <search className="relative">
      <span aria-hidden="true" className="absolute start-3 top-3 text-fg-muted">
        {isLooking ? <Spinner /> : <Search className="size-4" />}
      </span>
      <input
        type="search"
        aria-label={t('blog.search')}
        placeholder={t('blog.search')}
        maxLength={100}
        value={typed}
        onChange={({ target }) => setTyped(target.value)}
        className="h-10 w-full rounded-[10px] border border-border-strong bg-surface ps-9 pe-3 text-[16px] ring-sky placeholder:text-fg-muted md:w-54"
      />
    </search>
  );
}
