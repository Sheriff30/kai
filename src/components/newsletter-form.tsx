'use client';

import { useActionState, useId } from 'react';
import Link from 'next/link';
import { CircleAlert, CircleCheck } from 'lucide-react';

import { subscribe } from '@/actions/blog';
import { cn } from '@/lib/cn';
import { to } from '@/lib/lang';
import { useLanguage } from '@/lib/words-context';
import { Spinner } from '@/ui';

export function NewsletterForm() {
  const { t, lang } = useLanguage();
  const id = useId();
  const [{ error, typed, isIn, token }, send, isWaiting] = useActionState(subscribe, {});
  return (
    <form action={send} noValidate>
      <input type="hidden" name="lang" value={lang} />
      <label htmlFor={id} className="block text-[18px] leading-6.25 tracking-[-0.2px] text-fg-muted">
        {t('newsletter.email')}
      </label>
      <input
        key={typed}
        id={id}
        name="email"
        type="email"
        dir="ltr"
        autoComplete="email"
        placeholder="email@example.com"
        defaultValue={typed}
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-note`}
        className={cn(
          'mt-1.5 h-12.75 w-full rounded-[10px] border border-border-strong bg-surface px-4 text-[18px] text-fg ring-sky placeholder:text-fg-muted rtl:text-right',
          error && 'border-danger',
          isIn && 'border-success',
        )}
      />
      <div
        aria-live="polite"
        id={`${id}-note`}
        className="flex flex-wrap items-center gap-x-2 text-[16px] leading-5.25"
      >
        {error && (
          <p className="mt-1.5 flex items-center gap-2 text-danger">
            <CircleAlert aria-hidden="true" className="size-3.5" />
            {t(error)}
          </p>
        )}
        {isIn && (
          <p className="mt-1.5 flex items-center gap-2 text-success">
            <CircleCheck aria-hidden="true" className="size-3.5" />
            {t('newsletter.in')}
          </p>
        )}
        {token && (
          <Link
            href={to(lang, `/newsletter/leave?token=${token}`)}
            className="mt-1.5 text-fg-muted underline underline-offset-2 ring-sky"
          >
            {t('newsletter.leave')}
          </Link>
        )}
      </div>
      <button
        type="submit"
        disabled={isWaiting}
        className="mt-4 inline-flex h-12.75 cursor-pointer items-center gap-2 rounded-[10px] bg-[#93cefc] px-6 text-[18px] font-medium tracking-[-0.5px] text-[#1c1a19] ring-sky transition-colors hover:bg-[#75b0de] disabled:opacity-60"
      >
        {isWaiting && <Spinner />}
        {t('newsletter.send')}
      </button>
    </form>
  );
}
