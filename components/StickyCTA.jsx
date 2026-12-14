'use client';

import { useTranslations } from 'next-intl';
import { CallButton } from '@/components/CallButton';
import { WhatsAppButton } from '@/components/WhatsAppButton';

export function StickyCTA() {
  const wa = useTranslations('wa');

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 backdrop-blur md:hidden">
      <div className="grid grid-cols-2 gap-2 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <CallButton placement="sticky" className="w-full" />
        <WhatsAppButton placement="sticky" message={wa('general')} className="w-full" />
      </div>
    </div>
  );
}
