'use client';

import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Input } from '@/components/ui/input';
import { WhatsAppButton } from '@/components/WhatsAppButton';

const actions = [
  { id: 'coverage', messageKey: 'chatCoverage' },
  { id: 'plans', messageKey: 'chatPlans' },
  { id: 'business', messageKey: 'chatBusiness' },
  { id: 'person', messageKey: 'chatPerson' },
];

export function ChatWidget() {
  const t = useTranslations('chat');
  const a11y = useTranslations('a11y');
  const wa = useTranslations('wa');
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');

  const noteMessage = note.trim() ? wa('chatNote', { note: note.trim() }) : wa('general');

  return (
    <div className="fixed bottom-24 end-4 z-[45] md:bottom-6">
      {open ? (
        <div className="mb-3 w-[min(100vw-2rem,22rem)] rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-base font-semibold">{t('title')}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t('body')}</p>
            </div>
            <button
              type="button"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full hover:bg-foreground/5"
              onClick={() => setOpen(false)}
              aria-label={a11y('close')}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-4 grid gap-2">
            {actions.map((action) => (
              <WhatsAppButton
                key={action.id}
                variant="outline"
                message={wa(action.messageKey)}
                placement={`chat-${action.id}`}
                className="w-full justify-start"
              >
                {t(action.id)}
              </WhatsAppButton>
            ))}
          </div>
          <label htmlFor="chat-note" className="sr-only">
            {t('noteLabel')}
          </label>
          <Input
            id="chat-note"
            className="mt-3"
            dir="auto"
            value={note}
            placeholder={t('notePlaceholder')}
            onChange={(event) => setNote(event.target.value)}
          />
          <WhatsAppButton message={noteMessage} placement="chat-note" className="mt-2 w-full">
            {t('send')}
          </WhatsAppButton>
        </div>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        aria-label={t('open')}
        onClick={() => setOpen((value) => !value)}
        className="ms-auto grid h-14 w-14 place-items-center rounded-full bg-[#0066FF] text-white shadow-[0_12px_30px_-12px_rgba(0,102,255,0.9)]"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
