import { Column } from '@/components/column';
import { NewsletterForm } from '@/components/newsletter-form';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/newsletter', title: t('newsletter.title'), description: t('newsletter.text') });
};

export default async function NewsletterPage({ params }: Props) {
  const { t } = await languageOf(params);
  return (
    <Column className="md:min-h-[54.25rem]">
      <h1 className="title">{t('newsletter.title')}</h1>
      <p className="mt-4 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">{t('newsletter.text')}</p>
      <p className="mt-4 mb-6 text-[20px] leading-6.5 font-semibold tracking-[-0.5px]">{t('newsletter.invite')}</p>
      <NewsletterForm />
      <p className="mt-2 text-[16px] leading-5.25 tracking-[-0.2px] text-fg-muted">{t('newsletter.promise')}</p>
    </Column>
  );
}
