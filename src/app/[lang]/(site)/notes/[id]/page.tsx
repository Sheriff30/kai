import Link from 'next/link';
import { notFound } from 'next/navigation';
import { z } from 'zod';

import { Column } from '@/components/column';
import { Prose } from '@/components/prose';
import { to } from '@/lib/lang';
import { minutesToRead } from '@/lib/markdown';
import { getSharedNote } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string; id: string }> };

const read = async (params: Props['params']) => {
  const { id } = await params;
  const { lang, t, formats } = await languageOf(params);
  const note = z.uuid().safeParse(id).success ? await getSharedNote(id) : null;
  if (!note) notFound();
  return { lang, t, formats, id, note };
};

/** Written by a visitor, so search engines are asked to leave it. */
export const generateMetadata = async ({ params }: Props) => {
  const { lang, t, id, note } = await read(params);
  return metadataOf({ lang, path: `/notes/${id}`, title: note.title || t('write.untitled'), isPrivate: true });
};

export default async function SharedNotePage({ params }: Props) {
  const { lang, t, formats, note } = await read(params);
  return (
    <Column>
      <article dir="auto">
        <h1 className="text-[40px] leading-13 font-extrabold tracking-[-1px] break-words">
          {note.title || t('write.untitled')}
        </h1>
        <p className="my-3 text-[16px] leading-5.25 text-fg-muted">
          {formats.date(note.updated_at)}, {t('blog.minutes', { count: minutesToRead(note.body) })}
        </p>
        <Prose isArticle>{note.body}</Prose>
      </article>
      <p className="mt-8 border-t border-border pt-6 text-fg-muted">
        {t('write.byVisitor')}{' '}
        <Link href={to(lang, '/write')} className="font-medium text-fg underline underline-offset-4 ring-sky">
          {t('write.yours')}
        </Link>
      </p>
    </Column>
  );
}
