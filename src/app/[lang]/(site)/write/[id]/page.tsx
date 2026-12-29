import { notFound } from 'next/navigation';
import { z } from 'zod';

import { Column } from '@/components/column';
import { Editor } from '@/components/editor';
import { getNote } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string; id: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/write', title: t('write.heading'), isPrivate: true });
};

export default async function NotePage({ params }: Props) {
  const { t } = await languageOf(params);
  const { id } = await params;
  const note = z.uuid().safeParse(id).success ? await getNote(id) : null;
  if (!note) notFound();
  return (
    <Column isWide>
      <h1 className="sr-only">{t('write.heading')}</h1>
      <Editor note={note} />
    </Column>
  );
}
