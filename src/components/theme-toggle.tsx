'use client';

import { useSyncExternalStore } from 'react';

import { useLanguage } from '@/lib/words-context';

import { Mark } from './mark';

const watch = (onChange: () => void) => {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ['class'] });
  return () => observer.disconnect();
};
const isDarkNow = () => document.documentElement.classList.contains('dark');

export function ThemeToggle() {
  const { t } = useLanguage();
  const isDark = useSyncExternalStore(watch, isDarkNow, () => false);
  const handlePress = () => {
    document.documentElement.classList.toggle('dark', !isDark);
    try {
      localStorage.setItem('theme', isDark ? 'light' : 'dark');
    } catch {
      // Storage blocked: it lasts for this visit.
    }
  };
  const label = t(isDark ? 'site.toLight' : 'site.toDark');
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={handlePress}
      className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg border border-border bg-canvas ring-sky transition-colors hover:border-sky"
    >
      <Mark name={isDark ? 'icon-sun' : 'icon-moon'} className="size-4.25" />
    </button>
  );
}
