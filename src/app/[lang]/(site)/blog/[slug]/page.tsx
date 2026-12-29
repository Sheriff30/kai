import Link from 'next/link';
import { notFound } from 'next/navigation';

import { Column } from '@/components/column';
import { Comments } from '@/components/comments';
import { Prose } from '@/components/prose';
import { Reactions } from '@/components/reactions';
import { to } from '@/lib/lang';
import { getArticle, getArticles, getTalk } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { getUser } from '@/server/user';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string; slug: string }> };

const read = async (params: Props['params']) => {
  const { slug } = await params;
  const { lang, t, formats } = await languageOf(params);
  const article = await getArticle(lang, slug);
  if (!article) notFound();
  return { lang, t, formats, article };
};

export const generateMetadata = async ({ params }: Props) => {
  const { lang, article } = await read(params);
  return metadataOf({ lang, path: `/blog/${article.slug}`, title: article.title, description: article.description });
};

export default async function ArticlePage({ params }: Props) {
  const { lang, t, formats, article } = await read(params);
  const [{ reactions, comments }, user, all] = await Promise.all([getTalk(article.slug), getUser(), getArticles(lang)]);
  const at = all.findIndex(({ slug }) => slug === article.slug);
  const next = article.isListed ? all[(at + 1) % all.length] : undefined;
  // oxlint-disable-next-line react/purity -- how long ago things were said, for this request
  const now = Date.now();
  return (
    <Column>
      <div aria-hidden="true" className="reading-line" />
      <article>
        <h1 className="text-[40px] leading-13 font-extrabold tracking-[-1px] rtl:tracking-normal">{article.title}</h1>
        <p className="mt-4 flex flex-wrap gap-x-4 text-[16px] leading-5.25 tracking-[-0.2px] text-fg-muted italic md:mt-3 rtl:not-italic">
          <time dateTime={article.on}>{t('blog.published', { date: formats.date(article.on) })}</time>
          <span>{t('blog.minutes', { count: article.minutes })}</span>
        </p>
        <div className="mt-4 md:mt-3">
          <Prose isArticle>{article.body}</Prose>
        </div>
      </article>
      <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-2">
        {article.tags.map((tag) => (
          <li key={tag}>
            <Link
              href={to(lang, `/blog?tag=${tag}`)}
              className="rounded-xs text-fg-muted underline decoration-sky decoration-2 underline-offset-4 ring-sky hover:text-fg"
            >
              {t(`tags.${tag}`)}
            </Link>
          </li>
        ))}
      </ul>
      <section aria-labelledby="talk" className="mt-8 border-t border-border pt-8">
        <h2 id="talk" className="text-[24px] leading-8 font-semibold tracking-[-0.5px]">
          {t('talk.title', { count: comments.length })}
        </h2>
        <div className="mt-4 mb-8">
          <Reactions article={article.slug} reactions={reactions} />
        </div>
        <Comments article={article.slug} comments={comments} name={user?.name.slice(0, 40) ?? ''} now={now} />
      </section>
      {next && (
        <p className="mt-10 border-t border-border pt-8 text-fg-muted">
          {t('blog.next')}
          <Link
            href={to(lang, `/blog/${next.slug}`)}
            className="mt-1 block rounded-lg text-[20px] leading-6.5 font-semibold tracking-[-0.5px] text-fg decoration-sky decoration-3 underline-offset-4 ring-sky hover:underline"
          >
            {next.title}
          </Link>
        </p>
      )}
    </Column>
  );
}
