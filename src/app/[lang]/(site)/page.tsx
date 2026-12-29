import Link from 'next/link';

import { ArticleLine } from '@/components/article-line';
import { Column } from '@/components/column';
import { DashedTitle } from '@/components/dashed-title';
import { SocialLinks } from '@/components/social-links';
import { to } from '@/lib/lang';
import { getArticles } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };
const NEWEST = 5;

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return {
    ...metadataOf({ lang, path: '/', title: t('site.name'), description: t('site.description') }),
    title: { absolute: `${t('site.name')} · ${t('site.line')}` },
  };
};

export default async function HomePage({ params }: Props) {
  const { lang, t } = await languageOf(params);
  const articles = await getArticles(lang);
  return (
    <Column>
      <h1 className="greeting title">{t('home.hello')}</h1>
      <div className="mt-6 space-y-6.75 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">
        <p>{t('home.one')}</p>
        <p>{t('home.two')}</p>
      </div>
      <div className="mt-6 border-b border-border pb-8 md:pb-12">
        <SocialLinks />
      </div>
      <section className="mt-8 md:mt-12">
        <DashedTitle>{t('home.latest')}</DashedTitle>
        <ul className="mt-8 space-y-6">
          {articles.slice(0, NEWEST).map((article) => (
            <li key={article.slug}>
              <ArticleLine lang={lang} article={article} />
            </li>
          ))}
        </ul>
        <Link
          href={to(lang, '/blog')}
          className="mt-8 inline-block rounded-lg text-[18px] leading-6.75 font-medium tracking-[-0.5px] underline decoration-sky decoration-3 underline-offset-4 ring-sky"
        >
          {t('home.all')}
        </Link>
      </section>
    </Column>
  );
}
