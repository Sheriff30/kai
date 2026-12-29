import Link from 'next/link';

import { ArticleLine } from '@/components/article-line';
import { ArticleSearch } from '@/components/article-search';
import { Column } from '@/components/column';
import { DashedTitle } from '@/components/dashed-title';
import { to } from '@/lib/lang';
import { findArticles, getArticles } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ q?: string | string[]; tag?: string | string[] }>;
};

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/blog', title: t('blog.title'), description: t('blog.text') });
};

export default async function BlogPage({ params, searchParams }: Props) {
  const { lang, t } = await languageOf(params);
  const asked = await searchParams;
  const query = typeof asked.q === 'string' ? asked.q.trim().slice(0, 100) : '';
  const all = await getArticles(lang);
  const tag = all.flatMap(({ tags }) => tags).find((each) => each === asked.tag);
  const found = query ? await findArticles(lang, query) : all;
  const articles = tag ? found.filter(({ tags }) => tags.includes(tag)) : found;
  const about = tag ? t('blog.about', { tag: t(`tags.${tag}`) }) : t('blog.text');
  return (
    <Column>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <DashedTitle as="h1">{t('blog.title')}</DashedTitle>
        <ArticleSearch query={query} />
      </div>
      <p className="mt-1.5 mb-6 text-[20px] leading-6.5 font-semibold tracking-[-0.5px] text-fg-muted">
        {query ? t('blog.found', { count: articles.length, query }) : about}
        {(query || tag) && (
          <Link href={to(lang, '/blog')} className="ms-3 text-[16px] font-medium underline underline-offset-4 ring-sky">
            {t('blog.clear')}
          </Link>
        )}
      </p>
      <ul className="divide-y divide-border border-t border-border">
        {articles.map((article) => (
          <li key={article.slug} className="py-5 last:pb-0">
            <ArticleLine lang={lang} article={article} hasDescription />
          </li>
        ))}
      </ul>
    </Column>
  );
}
