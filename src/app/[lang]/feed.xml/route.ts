import { isLang, to } from '@/lib/lang';
import { SITE_URL } from '@/lib/site';
import { getArticles } from '@/server/blog';
import { languageOf } from '@/server/words';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const safe = (text: string) => text.replaceAll(/[&<>"]/g, (letter) => ESCAPES[letter] ?? letter);
const tag = (name: string, text: string) => `<${name}>${safe(text)}</${name}>`;

/** The articles, for a feed reader. */
export const GET = async (_request: Request, { params }: { params: Promise<{ lang: string }> }) => {
  if (!isLang((await params).lang)) return new Response(null, { status: 404 });
  const { lang, t } = await languageOf(params);
  const address = (path: string) => SITE_URL + to(lang, path);
  const items = (await getArticles(lang)).map(({ slug, title, description, on, tags }) =>
    [
      '<item>',
      tag('title', title),
      tag('link', address(`/blog/${slug}`)),
      tag('guid', address(`/blog/${slug}`)),
      tag('pubDate', new Date(on).toUTCString()),
      tag('description', description),
      ...tags.map((each) => tag('category', t(`tags.${each}`))),
      '</item>',
    ].join(''),
  );
  const feed = [
    '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel>',
    tag('title', t('site.name')),
    tag('link', address('/')),
    tag('description', t('site.description')),
    tag('language', lang),
    ...items,
    '</channel></rss>',
  ].join('\n');
  return new Response(feed, {
    headers: {
      'content-type': 'application/rss+xml; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=3600',
    },
  });
};
