'use client';

import { Check, Tv, Clapperboard, Wifi } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { formatPkr } from '@/lib/plans';
import { cn } from '@/lib/utils';

const extras = [
  { icon: Tv, key: 'channels' },
  { icon: Clapperboard, key: 'ott' },
  { icon: Wifi, key: 'wifi' },
];

export function PlanCard({ plan, detailed = false }) {
  const t = useTranslations('plans');
  const included = useTranslations('included');
  const fit = useTranslations('planFit');
  const wa = useTranslations('wa');
  const cta = useTranslations('cta');
  const price = formatPkr(plan.price);
  const isNew = plan.badge === 'new';

  return (
    <Card
      id={`plan-${plan.id}`}
      className={cn('relative flex h-full flex-col p-6', isNew && 'ring-2 ring-[#0066FF]')}
    >
      {isNew ? <Badge className="absolute end-5 top-5">{t('newBadge')}</Badge> : null}
      <p className="text-sm font-semibold text-[#0066FF]">{t('mbps')}</p>
      <p className="mt-2 text-5xl font-semibold tracking-tight" aria-label={t('speedLabel', { mbps: plan.mbps })}>
        <span dir="ltr">{plan.mbps}</span>
      </p>
      <p className="mt-4 flex flex-wrap items-end gap-2">
        <span className="text-3xl font-semibold" dir="ltr">
          {price}
        </span>
        <span className="mb-1 text-sm text-muted-foreground">{t('perMonth')}</span>
      </p>
      <p className="mt-1 text-sm font-medium text-[#0066FF]">{t('taxIncluded')}</p>
      <ul className="mt-5 space-y-2 text-sm">
        {extras.map((item) => (
          <li key={item.key} className="flex items-center gap-2">
            <Check className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
            <item.icon className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <span>{included(item.key)}</span>
          </li>
        ))}
      </ul>
      {detailed ? (
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">{t('fitLabel')} </span>
          {fit(String(plan.mbps))}
        </p>
      ) : null}
      <WhatsAppButton
        className="mt-6 w-full"
        size="lg"
        placement="plan-card"
        plan={plan.mbps}
        message={wa('plan', { mbps: plan.mbps, price })}
      >
        {cta('getPlan')}
      </WhatsAppButton>
    </Card>
  );
}
