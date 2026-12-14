import { Outfit, Syne, Noto_Sans_Arabic, Noto_Nastaliq_Urdu } from 'next/font/google';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { Analytics } from '@/components/Analytics';
import { ChatWidget } from '@/components/ChatWidget';
import { ExitIntentPopup } from '@/components/ExitIntentPopup';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { Providers } from '@/components/Providers';
import { StickyCTA } from '@/components/StickyCTA';
import { routing } from '@/i18n/routing';
import { assertLocale } from '@/i18n/locale';
import { SITE_URL } from '@/lib/contact';
import { localBusinessJsonLd } from '@/lib/seo';
import '../globals.css';

const sans = Outfit({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const display = Syne({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});
const urdu = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urdu',
  display: 'swap',
});
const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-nastaliq',
  display: 'swap',
});

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A1F44',
  colorScheme: 'dark light',
};

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t('homeTitle'),
      template: `%s · ${t('siteName')}`,
    },
    description: t('homeDescription'),
    applicationName: 'FiberLink',
    authors: [{ name: 'FiberLink' }],
    creator: 'FiberLink',
    icons: { icon: '/favicon.svg' },
    formatDetection: { telephone: true, email: false, address: false },
  };
}

export default async function LocaleLayout({ children, params }) {
  const locale = assertLocale(params.locale);
  const messages = await getMessages();
  const t = await getTranslations('a11y');
  const dir = locale === 'ur' ? 'rtl' : 'ltr';

  return (
    <html
      lang={locale}
      dir={dir}
      className={`dark ${sans.variable} ${display.variable} ${urdu.variable} ${nastaliq.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col pb-24 md:pb-0">
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <Analytics />
            <JsonLd data={localBusinessJsonLd()} />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0066FF] focus:px-4 focus:py-2 focus:text-white"
            >
              {t('skip')}
            </a>
            <Header />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer />
            <StickyCTA />
            <ChatWidget />
            <ExitIntentPopup />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
