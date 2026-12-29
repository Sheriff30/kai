import Link from 'next/link';

import { Column } from '@/components/column';
import { DashedTitle } from '@/components/dashed-title';
import { NewNote } from '@/components/new-note';
import { to } from '@/lib/lang';
import { plain } from '@/lib/markdown';
import { getNotes } from '@/server/blog';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/write', title: t('write.heading'), description: t('write.text') });
};

export default async function WritePage({ params }: Props) {
  const { lang, t, formats } = await languageOf(params);
  const notes = await getNotes();
  return (
    <Column>
      <DashedTitle as="h1">{t('write.heading')}</DashedTitle>
      <p className="mt-4 mb-6 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">{t('write.text')}</p>
      <NewNote />
      {notes.length > 0 && (
        <ul className="mt-8 divide-y divide-border border-t border-border">
          {notes.map(({ id, title, body, is_public, updated_at }) => (
            <li key={id} className="py-5">
              <h2 dir="auto" className="text-[20px] leading-6.5 font-semibold tracking-[-0.5px]">
                <Link
                  href={to(lang, `/write/${id}`)}
                  className="rounded-lg decoration-sky decoration-3 underline-offset-4 ring-sky hover:underline"
                >
                  {title || t('write.untitled')}
                </Link>
              </h2>
              <p className="mt-2 text-[16px] leading-5.25 text-fg-muted">
                {formats.date(updated_at, 'moment')}, {t(is_public ? 'write.shared' : 'write.private')}
              </p>
              <p dir="auto" className="mt-2 line-clamp-2 text-[18px] leading-6.75 text-fg-muted">
                {plain(body).slice(0, 240)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </Column>
  );
}
