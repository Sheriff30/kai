import type { MetadataRoute } from 'next';

import { LANGS, to } from '@/lib/lang';
import { SITE_URL } from '@/lib/site';
import { getArticles } from '@/server/blog';

const PATHS = ['/', '/blog', '/about', '/newsletter', '/write', '/blog/formatting-guide'];

/** Read from the database, so not while building. */
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getArticles('en');
  return [...PATHS, ...articles.map(({ slug }) => `/blog/${slug}`)].flatMap((path) =>
    LANGS.map((lang) => ({
      url: SITE_URL + to(lang, path),
      alternates: { languages: Object.fromEntries(LANGS.map((each) => [each, SITE_URL + to(each, path)])) },
    })),
  );
}
