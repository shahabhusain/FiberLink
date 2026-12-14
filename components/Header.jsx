'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { CallButton } from '@/components/CallButton';
import { LanguageToggle } from '@/components/LanguageToggle';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', key: 'home' },
  { href: '/plans', key: 'plans' },
  { href: '/business', key: 'business' },
  { href: '/coverage', key: 'coverage' },
  { href: '/contact#request', key: 'apply' },
  { href: '/contact', key: 'contact' },
];

export function Header() {
  const t = useTranslations('nav');
  const a11y = useTranslations('a11y');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4">
        <Logo />
        <nav className="ms-6 hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => {
            const active = pathname === link.href.split('#')[0] && !link.href.includes('#');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-full px-3 py-2 text-sm font-medium',
                  active ? 'bg-[#0066FF]/10 text-[#0066FF]' : 'text-foreground/80 hover:text-foreground'
                )}
                aria-current={active ? 'page' : undefined}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>
        <div className="ms-auto flex items-center gap-2">
          <LanguageToggle className="hidden sm:inline-flex" />
          <ThemeToggle />
          <CallButton placement="header" className="hidden md:inline-flex" />
          <WhatsAppButton placement="header" className="hidden md:inline-flex" />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-border lg:hidden"
            aria-expanded={open}
            aria-label={open ? a11y('closeMenu') : a11y('openMenu')}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav className="border-t border-border bg-background lg:hidden" aria-label="Mobile">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-2xl px-3 py-3 text-base font-medium',
                  pathname === link.href.split('#')[0] && !link.href.includes('#')
                    ? 'bg-[#0066FF]/10 text-[#0066FF]'
                    : 'hover:bg-foreground/5'
                )}
              >
                {t(link.key)}
              </Link>
            ))}
            <LanguageToggle className="mt-2 sm:hidden" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
