'use server';

import { refresh } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';

import { type FormAction, readForm, typedIn } from '@/lib/form';
import { isLang, to } from '@/lib/lang';
import { supabase } from '@/server/supabase';
import { ensureUser } from '@/server/user';
import { languageOf } from '@/server/words';

const text = (longest: number) => z.string().trim().min(1, 'errors.required').max(longest, 'errors.long');
const slug = z.string().regex(/^[a-z0-9-]{1,80}$/);
const lang = z.string().refine(isLang);

const REACTION = z.object({ article: slug, kind: z.enum(['clap', 'heart', 'idea', 'mountain']) });
/** A reaction, or the end of one. A visitor needs no account: they become a guest. */
export const react = async (article: string, kind: string): Promise<string | null> => {
  if (!REACTION.safeParse({ article, kind }).success) return 'errors.connection';
  await ensureUser();
  const { error } = await (await supabase()).rpc('react', { p_article: article, p_kind: kind });
  refresh();
  return error ? 'errors.connection' : null;
};

const COMMENT = z.object({ article: slug, parent: z.uuid().or(z.literal('')), name: text(40), body: text(1500) });
const COMMENT_PROBLEMS: Record<string, string> = { 'too many': 'errors.tooMany', gone: 'errors.gone' };
export const comment: FormAction = async (_state, form) => {
  const { data, failed } = readForm(COMMENT, form);
  if (failed) return failed;
  await ensureUser();
  const { article, parent, name, body } = data;
  const { error } = await (
    await supabase()
  ).rpc('comment', { p_article: article, p_name: name, p_body: body, ...(parent && { p_parent: parent }) });
  if (error) return { problem: COMMENT_PROBLEMS[error.message] ?? 'errors.connection', values: typedIn(form) };
  refresh();
  return { done: 'talk.done' };
};
export const uncomment = async (id: string) => {
  if (z.uuid().safeParse(id).success) await (await supabase()).rpc('uncomment', { p_id: id });
  refresh();
};

const email = z.string().trim().min(1, 'errors.required').max(120, 'errors.long').pipe(z.email('errors.email'));
export type Subscribed = { error?: string; typed?: string; token?: string | null; isIn?: boolean };
export const subscribe = async (_state: Subscribed, form: FormData): Promise<Subscribed> => {
  const { email: typed = '', lang: written } = typedIn(form);
  const parsed = z.object({ email, lang }).safeParse({ email: typed, lang: written });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? 'errors.email', typed };
  const { data, error } = await (
    await supabase()
  ).rpc('subscribe', { p_email: parsed.data.email, p_lang: parsed.data.lang });
  return error ? { error: 'errors.connection', typed } : { isIn: true, token: data, typed };
};
export const unsubscribe: FormAction = async (_state, form) => {
  const { data } = readForm(z.object({ token: z.uuid() }), form);
  if (!data) return { problem: 'errors.gone' };
  const { data: wasIn, error } = await (await supabase()).rpc('unsubscribe', { p_token: data.token });
  if (error) return { problem: 'errors.connection' };
  return wasIn ? { done: 'newsletter.out' } : { problem: 'errors.gone' };
};

export const newNote: FormAction = async (_state, form) => {
  const { lang: into, t } = await languageOf(Promise.resolve({ lang: typedIn(form).lang ?? '' }));
  await ensureUser();
  const { data, error } = await (
    await supabase()
  ).rpc('new_note', { p_title: t('write.sampleTitle'), p_body: t('write.sample') });
  if (error) return { problem: error.code === 'P0001' ? 'errors.full' : 'errors.connection' };
  redirect(to(into, `/write/${data}`));
};

const NOTE = z.object({
  id: z.uuid(),
  title: z.string().max(160),
  body: z.string().max(40_000),
  isPublic: z.boolean(),
});
/** Whether it was kept. */
export const saveNote = async (note: z.input<typeof NOTE>): Promise<boolean> => {
  const parsed = NOTE.safeParse(note);
  if (!parsed.success) return false;
  const { id, title, body, isPublic } = parsed.data;
  const { data, error } = await (
    await supabase()
  )
    .from('notes')
    .update({ title, body, is_public: isPublic })
    .eq('id', id)
    .select('id');
  return !error && data.length === 1;
};
export const removeNote: FormAction = async (_state, form) => {
  const { data } = readForm(z.object({ id: z.uuid(), lang }), form);
  if (!data) return { problem: 'errors.connection' };
  const { error } = await (await supabase()).from('notes').delete().eq('id', data.id);
  if (error) return { problem: 'errors.connection' };
  redirect(to(isLang(data.lang) ? data.lang : 'en', '/write'));
};
