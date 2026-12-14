import { routing } from '@/i18n/routing';
import { SITE_URL } from '@/lib/contact';

const paths = ['', '/plans', '/business', '/coverage', '/contact'];

export default function sitemap() {
  return routing.locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((code) => [code, `${SITE_URL}/${code}${path}`])),
      },
    }))
  );
}
