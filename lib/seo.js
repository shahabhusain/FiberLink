import { ADDRESS_LINES, GEO, HOURS, PHONE_E164, SITE_URL } from '@/lib/contact';
import { plans, formatPkr } from '@/lib/plans';
import { areas } from '@/lib/areas';

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: 'FiberLink',
    description:
      'Fiber internet for homes and businesses in Peshawar. Monthly plans from Rs. 2,900 to Rs. 25,999, tax included, with 200+ channels, OTT apps, and dual-band WiFi.',
    url: SITE_URL,
    telephone: PHONE_E164,
    currenciesAccepted: 'PKR',
    priceRange: `${formatPkr(2900)}–${formatPkr(25999)}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: ADDRESS_LINES[1],
      addressLocality: 'Peshawar',
      addressRegion: 'Khyber Pakhtunkhwa',
      addressCountry: 'PK',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: GEO.latitude,
      longitude: GEO.longitude,
    },
    areaServed: [
      { '@type': 'City', name: 'Peshawar' },
      ...areas
        .filter((area) => area.group === 'core')
        .map((area) => ({ '@type': 'Place', name: `${area.en}, Peshawar` })),
    ],
    openingHoursSpecification: HOURS.schemaDays.map((day) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: day,
      opens: '09:00',
      closes: '21:00',
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'FiberLink home plans',
      itemListElement: plans.map((plan) => ({
        '@type': 'Offer',
        name: `${plan.mbps} Mbps home fiber`,
        price: plan.price,
        priceCurrency: 'PKR',
        availability: 'https://schema.org/InStock',
        description: 'Monthly price, tax included. Includes 200+ channels, OTT apps, and dual-band WiFi.',
        url: `${SITE_URL}/en/plans#plan-${plan.id}`,
      })),
    },
  };
}

export function faqJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

export function breadcrumbJsonLd(locale, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}/${locale}${item.path}`,
    })),
  };
}

export async function pageMetadata({ locale, path, title, description }) {
  const url = `${SITE_URL}/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/en${path}`,
        ur: `${SITE_URL}/ur${path}`,
        'x-default': `${SITE_URL}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'FiberLink',
      locale: locale === 'ur' ? 'ur_PK' : 'en_PK',
      alternateLocale: locale === 'ur' ? ['en_PK'] : ['ur_PK'],
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title,
      description,
    },
  };
}
