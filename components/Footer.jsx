import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { CallButton } from '@/components/CallButton';
import { LogoMark } from '@/components/Logo';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { PHONE_DISPLAY } from '@/lib/contact';

const links = [
  { href: '/plans', key: 'plans' },
  { href: '/business', key: 'business' },
  { href: '/coverage', key: 'coverage' },
  { href: '/contact#request', key: 'apply' },
  { href: '/contact', key: 'contact' },
];

export async function Footer() {
  const t = await getTranslations('footer');
  const nav = await getTranslations('nav');
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0A1F44] text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_0.8fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#0066FF] text-white">
              <LogoMark />
            </span>
            <span className="font-display text-lg font-semibold" dir="ltr">
              FiberLink
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{t('blurb')}</p>
          <p className="mt-4 text-sm text-white/80">{t('areas')}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/60">{t('explore')}</p>
          <ul className="mt-3 space-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-white/85 hover:text-white">
                  {nav(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white/60">{t('reach')}</p>
          <p className="mt-3 text-lg font-semibold" dir="ltr">
            {PHONE_DISPLAY}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <CallButton placement="footer" className="border-white/15 bg-white/10 text-white hover:bg-white/15" />
            <WhatsAppButton placement="footer" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto w-full max-w-6xl px-4 py-4 text-sm text-white/60">
          © {year} {t('rights')}
        </p>
      </div>
    </footer>
  );
}
