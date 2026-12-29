'use client';

import { type KeyboardEvent, useRef, useState } from 'react';
import Link from 'next/link';
import { Download } from 'lucide-react';

import { cn } from '@/lib/cn';
import { to } from '@/lib/lang';
import { minutesToRead, wordsIn } from '@/lib/markdown';
import { useLanguage } from '@/lib/words-context';
import type { Note } from '@/server/blog';
import { Button, useToast } from '@/ui';

import { Prose } from './prose';
import { RemoveNote } from './remove-note';
import { useDraft } from './use-draft';
import { type Tool, TOOLS } from './writing-tools';

/** Markdown on one side, the page it makes on the other. */
export function Editor({ note }: { note: Note }) {
  const { t, lang } = useLanguage();
  const toast = useToast();
  const { draft, state, update } = useDraft(note);
  const [view, setView] = useState<'write' | 'read'>('write');
  const area = useRef<HTMLTextAreaElement>(null);

  const apply = ({ change }: Tool) => {
    const box = area.current;
    if (!box) return;
    const { text, start, end } = change({ text: draft.body, start: box.selectionStart, end: box.selectionEnd });
    update({ body: text });
    requestAnimationFrame(() => {
      box.focus();
      box.setSelectionRange(start, end);
    });
  };
  const handleKey = (event: KeyboardEvent) => {
    if (!(event.metaKey || event.ctrlKey) || event.altKey) return;
    const tool = TOOLS.find(({ key }) => key === event.key.toLowerCase());
    if (!tool) return;
    event.preventDefault();
    apply(tool);
  };
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([`# ${draft.title}\n\n${draft.body}`], { type: 'text/markdown' }));
    link.download = `${draft.title.trim().replaceAll(/[\\/:*?"<>|\s]+/g, '-') || 'note'}.md`;
    link.click();
    URL.revokeObjectURL(link.href);
  };
  const address = to(lang, `/notes/${note.id}`);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(location.origin + address);
    toast(t('write.copied'));
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-fg-muted">
        <output className={cn(state === 'failed' && 'text-danger')}>{t(`write.${state}`)}</output>
        <p>
          {t('write.words', { count: wordsIn(draft.body) })}, {t('blog.minutes', { count: minutesToRead(draft.body) })}
        </p>
        <div className="ms-auto flex items-center gap-2">
          <label className="flex h-9 cursor-pointer items-center gap-2 font-medium text-fg">
            <input
              type="checkbox"
              checked={draft.isPublic}
              onChange={({ target }) => update({ isPublic: target.checked })}
              className="size-4.5 accent-accent"
            />
            {t('write.share')}
          </label>
          <Button
            size="icon"
            variant="ghost"
            aria-label={t('write.download')}
            title={t('write.download')}
            onClick={handleDownload}
          >
            <Download aria-hidden="true" />
          </Button>
        </div>
      </div>
      {draft.isPublic && (
        <div className="flex flex-wrap items-center gap-3 rounded-[10px] border border-sky bg-sky/15 px-4 py-2.5">
          <p className="grow">{t('write.isShared')}</p>
          <Link href={address} className="font-medium underline underline-offset-4 ring-sky">
            {t('write.open')}
          </Link>
          <Button size="sm" variant="outline" onClick={() => void handleCopy()}>
            {t('write.copy')}
          </Button>
        </div>
      )}
      <input
        aria-label={t('write.title')}
        placeholder={t('write.title')}
        dir="auto"
        maxLength={160}
        value={draft.title}
        onChange={({ target }) => update({ title: target.value })}
        className="w-full rounded-lg bg-transparent py-1 text-[32px] leading-10 font-extrabold tracking-[-0.5px] ring-sky placeholder:text-fg-muted"
      />
      <div className="flex rounded-[10px] border border-border bg-surface p-1 lg:hidden">
        {(['write', 'read'] as const).map((each) => (
          <button
            key={each}
            type="button"
            aria-pressed={view === each}
            onClick={() => setView(each)}
            className="h-9 grow cursor-pointer rounded-lg font-medium text-fg-muted ring-sky aria-pressed:bg-border aria-pressed:text-fg"
          >
            {t(`write.${each}`)}
          </button>
        ))}
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div
          className={cn(
            'overflow-hidden rounded-xl border border-border-strong bg-surface focus-within:border-sky-ink',
            view === 'read' && 'max-lg:hidden',
          )}
        >
          <div
            role="toolbar"
            aria-label={t('write.tools')}
            className="flex flex-wrap gap-0.5 border-b border-border p-1.5"
          >
            {TOOLS.map((tool) => {
              const label = t(`write.tool.${tool.name}`);
              return (
                <button
                  key={tool.name}
                  type="button"
                  aria-label={label}
                  title={tool.key ? `${label} (Ctrl ${tool.key.toUpperCase()})` : label}
                  onClick={() => apply(tool)}
                  className="grid size-9 cursor-pointer place-items-center rounded-md text-fg-muted ring-sky transition-colors hover:bg-sky/25 hover:text-fg"
                >
                  <tool.Icon aria-hidden="true" className="size-4" />
                </button>
              );
            })}
          </div>
          <textarea
            ref={area}
            aria-label={t('write.body')}
            dir="auto"
            maxLength={40_000}
            value={draft.body}
            onKeyDown={handleKey}
            onChange={({ target }) => update({ body: target.value })}
            spellCheck
            className="block field-sizing-content min-h-120 w-full resize-none bg-transparent p-4 font-mono text-[15px] leading-6.5 outline-none"
          />
        </div>
        <section
          aria-label={t('write.read')}
          dir="auto"
          className={cn('min-w-0 lg:py-3', view === 'write' && 'max-lg:hidden')}
        >
          <Prose>{draft.body}</Prose>
        </section>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border pt-5">
        <Link href={to(lang, '/blog/formatting-guide')} className="underline underline-offset-4 ring-sky">
          {t('write.guide')}
        </Link>
        <div className="ms-auto">
          <RemoveNote id={note.id} />
        </div>
      </div>
    </div>
  );
}
