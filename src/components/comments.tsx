'use client';

import { useState } from 'react';

import { uncomment } from '@/actions/blog';
import { useLanguage } from '@/lib/words-context';
import type { Comment } from '@/server/blog';
import { Button } from '@/ui';

import { CommentForm } from './comment-form';

type LineProps = { article: string; name: string; now: number; comment: Comment };

function CommentLine({ article, name, now, comment: { id, parent, name: who, body, at, is_mine } }: LineProps) {
  const { t, formats } = useLanguage();
  const [isAnswering, setIsAnswering] = useState(false);
  return (
    <article className="flex gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-sky/35 font-bold uppercase"
      >
        {[...who][0]}
      </span>
      <div className="min-w-0 grow">
        <p className="flex flex-wrap items-baseline gap-x-2">
          <bdi className="font-semibold break-words">{who}</bdi>
          <time dateTime={at} className="text-sm text-fg-muted">
            {formats.ago(at, now)}
          </time>
        </p>
        <p dir="auto" className="mt-1 leading-6.75 break-words whitespace-pre-line text-fg-muted">
          {body}
        </p>
        <div className="-ms-2.5 mt-1 flex">
          <Button size="sm" variant="ghost" aria-expanded={isAnswering} onClick={() => setIsAnswering(!isAnswering)}>
            {t('talk.reply')}
          </Button>
          {is_mine && (
            <Button size="sm" variant="ghost" onClick={() => void uncomment(id)}>
              {t('talk.remove')}
            </Button>
          )}
        </div>
        {isAnswering && (
          <div className="mt-3">
            <CommentForm article={article} name={name} parent={parent ?? id} onDone={() => setIsAnswering(false)} />
          </div>
        )}
      </div>
    </article>
  );
}

type Props = { article: string; name: string; comments: Comment[]; now: number };

/** What readers say, and what is said back. */
export const Comments = ({ comments, ...shared }: Props) => {
  const under = (parent: string | null) => comments.filter((each) => (each.parent ?? null) === parent);
  return (
    <>
      <CommentForm article={shared.article} name={shared.name} />
      <ul className="mt-8 space-y-6 empty:hidden">
        {under(null).map((each) => (
          <li key={each.id}>
            <CommentLine comment={each} {...shared} />
            <ul className="ms-6 mt-5 space-y-5 border-s-2 border-border ps-5 empty:hidden">
              {under(each.id).map((reply) => (
                <li key={reply.id}>
                  <CommentLine comment={reply} {...shared} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
};
