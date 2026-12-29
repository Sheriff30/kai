import Link from 'next/link';

import { type Lang, to } from '@/lib/lang';
import type { Article } from '@/server/blog';
import { languageOf } from '@/server/words';

type Props = { lang: Lang; article: Article & { line?: string }; hasDescription?: boolean };

/** The line a search found, with its words between ⟦ and ⟧. */
const Found = ({ line }: { line: string }) =>
  line.split(/[⟦⟧]/).map((part, index) =>
    index % 2 ? (
      <mark key={index} className="rounded-xs bg-sky/50 text-fg">
        {part}
      </mark>
    ) : (
      part
    ),
  );

export async function ArticleLine({ lang, article: { slug, title, on, description, line }, hasDescription }: Props) {
  const { formats } = await languageOf(Promise.resolve({ lang }));
  const Title = hasDescription ? 'h2' : 'h3';
  return (
    <article>
      <Title className="text-[20px] leading-6.5 font-semibold tracking-[-0.5px]">
        <Link
          href={to(lang, `/blog/${slug}`)}
          className="rounded-lg decoration-sky decoration-3 underline-offset-4 ring-sky hover:underline"
        >
          {title}
        </Link>
      </Title>
      <p className="mt-2 text-[16px] leading-5.25 tracking-[-0.2px] text-fg-muted italic rtl:not-italic">
        <time dateTime={on}>{formats.date(on)}</time>
      </p>
      {hasDescription && (
        <p className="mt-2 text-[18px] leading-6.75 tracking-[-0.2px] text-fg-muted">
          {line ? <Found line={line} /> : description}
        </p>
      )}
    </article>
  );
}
