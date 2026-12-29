'use client';

import { useOptimistic, useTransition } from 'react';

import { react } from '@/actions/blog';
import { REACTIONS } from '@/lib/reactions';
import { useLanguage } from '@/lib/words-context';
import type { Reaction } from '@/server/blog';
import { useToast } from '@/ui';

const toggle = (reactions: Reaction[], kind: string): Reaction[] => {
  const { count, is_mine } = reactions.find((each) => each.kind === kind) ?? { count: 0, is_mine: false };
  return [
    ...reactions.filter((each) => each.kind !== kind),
    { kind, count: count + (is_mine ? -1 : 1), is_mine: !is_mine },
  ];
};

/** Four ways to say something without writing it. */
export function Reactions({ article, reactions }: { article: string; reactions: Reaction[] }) {
  const { t } = useLanguage();
  const toast = useToast();
  const [shown, press] = useOptimistic(reactions, toggle);
  const [, start] = useTransition();
  const handlePress = (kind: string) =>
    start(async () => {
      press(kind);
      const problem = await react(article, kind);
      if (problem) toast(t(problem));
    });
  return (
    <ul className="flex flex-wrap gap-2.5">
      {REACTIONS.map(({ kind, face }) => {
        const { count, is_mine } = shown.find((each) => each.kind === kind) ?? { count: 0, is_mine: false };
        return (
          <li key={kind}>
            <button
              type="button"
              aria-pressed={is_mine}
              aria-label={t(`talk.${kind}`, { count })}
              onClick={() => handlePress(kind)}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-[10px] border border-border-strong bg-surface px-3 ring-sky transition-[border-color,scale] hover:border-sky active:scale-95 aria-pressed:border-sky-ink aria-pressed:bg-sky/20"
            >
              <span aria-hidden="true">{face}</span>
              <span aria-hidden="true" className="min-w-3 text-center font-medium tabular-nums">
                {count}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
