import 'server-only';

import { cache } from 'react';

import type { Lang } from '@/lib/lang';
import { minutesToRead } from '@/lib/markdown';

import { supabase } from './supabase';
import { getUser } from './user';

export const getArticles = cache(async (lang: Lang) => {
  const { data, error } = await (
    await supabase()
  )
    .from('articles')
    .select('slug, title_en, title_ar, description_en, description_ar, tags, published_on')
    .eq('is_listed', true)
    .order('published_on', { ascending: false });
  if (error) throw error;
  return data.map((row) => ({
    slug: row.slug,
    title: lang === 'ar' ? row.title_ar : row.title_en,
    description: lang === 'ar' ? row.description_ar : row.description_en,
    tags: row.tags,
    on: row.published_on,
  }));
});
export type Article = Awaited<ReturnType<typeof getArticles>>[number];

export const getArticle = cache(async (lang: Lang, slug: string) => {
  const { data, error } = await (
    await supabase()
  )
    .from('articles')
    .select('title_en, title_ar, description_en, description_ar, body_en, body_ar, tags, published_on, is_listed')
    .eq('slug', slug)
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const isArabic = lang === 'ar';
  const body = isArabic ? data.body_ar : data.body_en;
  return {
    slug,
    title: isArabic ? data.title_ar : data.title_en,
    description: isArabic ? data.description_ar : data.description_en,
    body,
    minutes: minutesToRead(body),
    tags: data.tags,
    on: data.published_on,
    isListed: data.is_listed,
  };
});

/** The articles that hold the words, with the line they were found in. */
export const findArticles = async (lang: Lang, query: string) => {
  const articles = await getArticles(lang);
  const { data, error } = await (await supabase()).rpc('find', { p_query: query, p_lang: lang });
  if (error) throw error;
  return data.flatMap(({ slug, line }) => {
    const article = articles.find((each) => each.slug === slug);
    return article ? [{ ...article, line }] : [];
  });
};

export const getTalk = async (article: string) => {
  const client = await supabase();
  const [reactions, comments] = await Promise.all([
    client.rpc('reactions_of', { p_article: article }),
    client.rpc('comments_of', { p_article: article }),
  ]);
  const failed = reactions.error ?? comments.error;
  if (failed) throw failed;
  return { reactions: reactions.data ?? [], comments: comments.data ?? [] };
};
export type Reaction = Awaited<ReturnType<typeof getTalk>>['reactions'][number];
export type Comment = Awaited<ReturnType<typeof getTalk>>['comments'][number];

const NOTE = 'id, title, body, is_public, updated_at';
export const getNotes = async () => {
  if (!(await getUser())) return [];
  const { data, error } = await (await supabase()).from('notes').select(NOTE).order('updated_at', { ascending: false });
  if (error) throw error;
  return data;
};
export const getNote = async (id: string) => {
  if (!(await getUser())) return null;
  const { data, error } = await (await supabase()).from('notes').select(NOTE).eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
};
export type Note = NonNullable<Awaited<ReturnType<typeof getNote>>>;

export const getSharedNote = cache(async (id: string) => {
  const { data, error } = await (await supabase()).rpc('shared_note', { p_id: id });
  if (error) throw error;
  return data[0] ?? null;
});
