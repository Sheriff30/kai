import { Column } from '@/components/column';
import { LeaveForm } from '@/components/leave-form';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }>; searchParams: Promise<{ token?: string | string[] }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/newsletter/leave', title: t('newsletter.leaveTitle'), isPrivate: true });
};

/** Leaving takes a press: some mail programs open every link by themselves. */
export default async function LeavePage({ params, searchParams }: Props) {
  const { t } = await languageOf(params);
  const { token } = await searchParams;
  return (
    <Column>
      <h1 className="title">{t('newsletter.leaveTitle')}</h1>
      <p className="mt-4 mb-6 text-[18px] leading-6.75 text-fg-muted">{t('newsletter.leaveText')}</p>
      <LeaveForm token={typeof token === 'string' ? token : ''} />
    </Column>
  );
}
