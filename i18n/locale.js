import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { routing } from './routing';

export function assertLocale(locale) {
  if (!routing.locales.includes(locale)) notFound();
  setRequestLocale(locale);
  return locale;
}
