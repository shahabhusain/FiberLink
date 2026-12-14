'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CallButton } from '@/components/CallButton';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const ARM_MS = 5000;

export function ExitIntentPopup() {
  const t = useTranslations('exit');
  const wa = useTranslations('wa');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let armed = false;
    let shown = false;
    const arm = window.setTimeout(() => {
      armed = true;
    }, ARM_MS);

    function alreadyHandled() {
      try {
        return sessionStorage.getItem('fl-exit-shown') === '1' || sessionStorage.getItem('fl-lead') === '1';
      } catch {
        return false;
      }
    }

    function show() {
      if (!armed || shown || alreadyHandled()) return;
      shown = true;
      try {
        sessionStorage.setItem('fl-exit-shown', '1');
      } catch {
        /* private mode */
      }
      setOpen(true);
    }

    function onLeave(event) {
      if (event.relatedTarget || event.toElement) return;
      if (event.clientY > 8) return;
      show();
    }

    const touchTimer = window.matchMedia('(pointer: coarse)').matches
      ? window.setTimeout(show, 45000)
      : null;

    document.addEventListener('mouseout', onLeave);
    return () => {
      window.clearTimeout(arm);
      if (touchTimer) window.clearTimeout(touchTimer);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('title')}</DialogTitle>
          <DialogDescription>{t('body')}</DialogDescription>
        </DialogHeader>
        <div className="grid gap-2 sm:grid-cols-2">
          <WhatsAppButton placement="exit" message={wa('exit')} className="w-full" />
          <CallButton placement="exit" className="w-full" />
        </div>
        <button type="button" className="text-sm text-muted-foreground underline-offset-4 hover:underline" onClick={() => setOpen(false)}>
          {t('dismiss')}
        </button>
      </DialogContent>
    </Dialog>
  );
}
