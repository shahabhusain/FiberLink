'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const t = useTranslations('a11y');
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const dark = !mounted || resolvedTheme !== 'light';

  return (
    <button
      type="button"
      aria-label={dark ? t('themeLight') : t('themeDark')}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
