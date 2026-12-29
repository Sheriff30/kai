import { LanguageLink } from './language-link';
import { SocialLinks } from './social-links';

export const SiteFooter = () => (
  <footer className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-4 pb-8 text-[16px] tracking-[-0.5px] text-fg-muted">
    <p lang="en" dir="ltr">
      Made with love by Sherif Fouad
    </p>
    <div className="ms-auto flex items-center gap-2">
      <LanguageLink />
      <SocialLinks isPlain />
    </div>
  </footer>
);
