export default function manifest() {
  return {
    name: 'FiberLink Peshawar',
    short_name: 'FiberLink',
    description: 'Fiber internet in Peshawar. WhatsApp or call.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#0A1F44',
    theme_color: '#0A1F44',
    lang: 'en',
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
