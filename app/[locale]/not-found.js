'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="mx-auto flex min-h-[50vh] w-full max-w-lg flex-col items-start justify-center px-4 py-24">
      <h1 className="text-4xl">{t('title')}</h1>
      <p className="mt-3 text-muted-foreground">{t('body')}</p>
      <Link href="/" className="mt-6 inline-flex h-11 items-center rounded-full bg-[#0066FF] px-5 text-sm font-semibold text-white">
        {t('home')}
      </Link>
    </div>
  );
}
