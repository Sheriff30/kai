import { Column } from '@/components/column';
import { SocialLinks } from '@/components/social-links';
import { metadataOf } from '@/server/metadata';
import { languageOf } from '@/server/words';

type Props = { params: Promise<{ lang: string }> };

export const generateMetadata = async ({ params }: Props) => {
  const { lang, t } = await languageOf(params);
  return metadataOf({ lang, path: '/about', title: t('about.title'), description: t('about.text') });
};

const BOOKS = ['one', 'two', 'three', 'four'];

export default async function AboutPage({ params }: Props) {
  const { t } = await languageOf(params);
  return (
    <Column>
      <h1 className="greeting title">{t('about.title')}</h1>
      <div className="mt-6 space-y-6.75 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">
        <p>{t('about.text')}</p>
        <p>{t('about.reading')}</p>
        <p>{t('about.outside')}</p>
        <h2>{t('about.books')}</h2>
        <ul>
          {BOOKS.map((book) => (
            <li key={book}>{t(`about.book.${book}`)}</li>
          ))}
        </ul>
        <p>{t('about.desk')}</p>
      </div>
      {/* oxlint-disable-next-line nextjs/no-img-element -- already the size it is shown at */}
      <img
        src="/images/workspace.webp"
        alt={t('about.picture')}
        width={600}
        height={368}
        loading="lazy"
        className="mt-6 h-auto w-full rounded-xl"
      />
      <p className="mt-6 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">{t('about.end')}</p>
      <h2 className="mt-6 mb-4 text-[24px] leading-7.75 font-semibold tracking-[-0.5px]">{t('about.follow')}</h2>
      <SocialLinks />
    </Column>
  );
}
