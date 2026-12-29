'use client';

import { useState } from 'react';

import { comment } from '@/actions/blog';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, Field, SubmitButton, TextField } from '@/ui';

type Props = { article: string; name: string; parent?: string; onDone?: () => void };

export function CommentForm({ article, name, parent = '', onDone }: Props) {
  const { t } = useLanguage();
  // A new key empties the form once it has gone through.
  const [sent, setSent] = useState(0);
  const handleDone = () => {
    setSent(sent + 1);
    onDone?.();
  };
  return (
    <ActionForm key={sent} action={comment} onDone={handleDone} className="flex flex-col items-start gap-4">
      <input type="hidden" name="article" value={article} />
      <input type="hidden" name="parent" value={parent} />
      <Field
        name="name"
        required
        maxLength={40}
        defaultValue={name}
        autoComplete="name"
        label={t('talk.name')}
        className="w-full max-w-72"
      />
      <TextField
        name="body"
        required
        maxLength={1500}
        rows={3}
        label={t(parent ? 'talk.answer' : 'talk.body')}
        className="w-full"
      />
      <SubmitButton>{t('talk.send')}</SubmitButton>
    </ActionForm>
  );
}
