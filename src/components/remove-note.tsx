'use client';

import { useState } from 'react';

import { removeNote } from '@/actions/blog';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, Button, SubmitButton } from '@/ui';

/** Asks once more before it deletes. */
export function RemoveNote({ id }: { id: string }) {
  const { t, lang } = useLanguage();
  const [isSure, setIsSure] = useState(false);
  if (!isSure)
    return (
      <Button variant="ghost" onClick={() => setIsSure(true)}>
        {t('write.remove')}
      </Button>
    );
  return (
    <ActionForm action={removeNote} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="lang" value={lang} />
      <span>{t('write.sure')}</span>
      <SubmitButton variant="danger">{t('write.remove')}</SubmitButton>
      <Button variant="ghost" onClick={() => setIsSure(false)}>
        {t('write.keep')}
      </Button>
    </ActionForm>
  );
}
