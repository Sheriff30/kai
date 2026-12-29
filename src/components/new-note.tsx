'use client';

import { PenLine } from 'lucide-react';

import { newNote } from '@/actions/blog';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, SubmitButton } from '@/ui';

export function NewNote() {
  const { t, lang } = useLanguage();
  return (
    <ActionForm action={newNote}>
      <input type="hidden" name="lang" value={lang} />
      <SubmitButton size="lg">
        <PenLine aria-hidden="true" />
        {t('write.new')}
      </SubmitButton>
    </ActionForm>
  );
}
