'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { cn } from '@/lib/utils';

const options = [
  { locale: 'en', label: 'EN' },
  { locale: 'ur', label: 'اردو' },
];

export function LanguageToggle({ className }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('a11y');

  function setLocale(next) {
    if (next === locale) return;
    router.replace(pathname, { locale: next });
  }

  return (
    <div
      role="group"
      aria-label={t('language')}
      className={cn('inline-flex rounded-full border border-border bg-card p-1', className)}
    >
      {options.map((option) => {
        const active = option.locale === locale;
        return (
          <button
            key={option.locale}
            type="button"
            lang={option.locale}
            aria-pressed={active}
            onClick={() => setLocale(option.locale)}
            className={cn(
              'min-w-11 rounded-full px-3 py-1.5 text-sm font-semibold',
              active ? 'bg-[#0066FF] text-white' : 'text-foreground hover:bg-foreground/5'
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
