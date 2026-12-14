'use client';

import { Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import { PHONE_DISPLAY, PHONE_E164 } from '@/lib/contact';
import { trackContactClick } from '@/lib/tracking';

export function CallButton({
  placement,
  children,
  variant = 'outline',
  size = 'default',
  className,
  iconOnly = false,
}) {
  const t = useTranslations('cta');
  const label = children || t('call');

  return (
    <Button asChild variant={variant} size={iconOnly ? 'icon' : size} className={className}>
      <a
        href={`tel:${PHONE_E164}`}
        data-channel="call"
        data-placement={placement || 'unknown'}
        aria-label={iconOnly ? t('callAria', { phone: PHONE_DISPLAY }) : undefined}
        onClick={() => trackContactClick({ channel: 'call', placement })}
      >
        <Phone aria-hidden="true" />
        {iconOnly ? <span className="sr-only">{label}</span> : label}
      </a>
    </Button>
  );
}
