export const WHATSAPP_NUMBER = '923109361127';

export const PHONE_E164 = '+923109361127';

export const PHONE_DISPLAY = '+92 310 9361127';

// TODO: Replace with the registered office address.
export const ADDRESS_LINES = ['FiberLink', 'Saddar', 'Peshawar, Khyber Pakhtunkhwa', 'Pakistan'];

// TODO: Replace with the office pin. This query opens a city-level Peshawar map.
export const MAP_QUERY = 'Peshawar, Khyber Pakhtunkhwa, Pakistan';

export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&z=12&output=embed`;

export const MAP_LINK = `https://maps.google.com/?q=${encodeURIComponent(MAP_QUERY)}`;

// TODO: Replace with the office coordinates for LocalBusiness schema.
export const GEO = { latitude: 34.0151, longitude: 71.5249 };

// TODO: Confirm published sales hours before launch.
export const HOURS = { days: 'Mon–Sat', time: '9:00–21:00 PKT', schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };

// TODO: Set NEXT_PUBLIC_SITE_URL to the production domain.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://fiberlink.pk';

// TODO: Set NEXT_PUBLIC_GA_ID to the GA4 measurement ID (G-XXXXXXXX).
export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || '';

// TODO: Set NEXT_PUBLIC_META_PIXEL_ID to the Meta Pixel ID.
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';

export function whatsAppHref(message) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
