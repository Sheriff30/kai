import { cn } from '@/lib/cn';

import { Mark } from './mark';

const SOCIAL = [
  { name: 'X', href: 'https://x.com', icon: 'logo-x' },
  { name: 'GitHub', href: 'https://github.com', icon: 'logo-github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'logo-linkedin' },
  { name: 'Frontend Mentor', href: 'https://www.frontendmentor.io', icon: 'logo-frontend-mentor' },
];

/** In boxes, or just the marks. */
export const SocialLinks = ({ isPlain }: { isPlain?: boolean }) => (
  <ul className={cn('flex', isPlain ? 'gap-4' : 'gap-3')}>
    {SOCIAL.map(({ name, href, icon }) => (
      <li key={name}>
        <a
          href={href}
          aria-label={name}
          className={cn(
            'block rounded-[10px] text-fg ring-sky transition-colors',
            isPlain
              ? 'hover:text-sky-ink'
              : 'grid size-10 place-items-center border border-border bg-surface hover:border-sky',
          )}
        >
          <Mark name={icon} className="size-4.5" />
        </a>
      </li>
    ))}
  </ul>
);
