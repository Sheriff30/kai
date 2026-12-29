'use client';

import { unsubscribe } from '@/actions/blog';
import { useLanguage } from '@/lib/words-context';
import { ActionForm, SubmitButton } from '@/ui';

export function LeaveForm({ token }: { token: string }) {
  const { t } = useLanguage();
  return (
    <ActionForm action={unsubscribe} isDoneInside className="flex flex-col items-start gap-4">
      <input type="hidden" name="token" value={token} />
      <SubmitButton variant="outline" size="lg">
        {t('newsletter.leave')}
      </SubmitButton>
    </ActionForm>
  );
}
