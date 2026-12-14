'use client';

import { useTranslations } from 'next-intl';
import { CallButton } from '@/components/CallButton';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export default function Error({ reset }) {
  const t = useTranslations('error');

  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-lg flex-col items-start justify-center px-4 py-24">
      <h1 className="text-4xl">{t('title')}</h1>
      <p className="mt-3 text-muted-foreground">{t('body')}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={() => reset()} className="inline-flex h-11 items-center rounded-full bg-[#0066FF] px-5 text-sm font-semibold text-white">
          {t('retry')}
        </button>
        <WhatsAppButton placement="error" />
        <CallButton placement="error" />
      </div>
    </div>
  );
}
