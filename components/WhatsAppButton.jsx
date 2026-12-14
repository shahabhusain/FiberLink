'use client';

import { MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { whatsAppHref } from '@/lib/contact';
import { trackContactClick } from '@/lib/tracking';

export function WhatsAppButton({
  message,
  placement,
  plan,
  area,
  children,
  variant = 'default',
  size = 'default',
  className,
  showIcon = true,
  iconOnly = false,
  ariaLabel,
}) {
  const t = useTranslations('cta');
  const wa = useTranslations('wa');
  const text = message || wa('general');
  const label = children || t('whatsapp');

  return (
    <Button asChild variant={variant} size={iconOnly ? 'icon' : size} className={className}>
      <a
        href={whatsAppHref(text)}
        target="_blank"
        rel="noopener noreferrer"
        data-channel="whatsapp"
        data-placement={placement || 'unknown'}
        aria-label={ariaLabel || (iconOnly ? t('whatsappAria') : undefined)}
        onClick={() => trackContactClick({ channel: 'whatsapp', placement, plan, area })}
      >
        {showIcon ? <MessageCircle aria-hidden="true" /> : null}
        {iconOnly ? <span className="sr-only">{label}</span> : label}
      </a>
    </Button>
  );
}
