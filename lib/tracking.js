/**
 * Fires on every WhatsApp and call click.
 * GA4 events: whatsapp_click | call_click, plus generate_lead.
 * Meta Pixel: Contact, plus custom WhatsAppClick | CallClick.
 */
export function trackContactClick({ channel, placement, plan, area }) {
  if (typeof window === 'undefined') return;

  const params = {
    method: channel,
    placement: placement || 'unknown',
    ...(plan ? { plan_mbps: String(plan) } : {}),
    ...(area ? { area } : {}),
  };

  try {
    window.sessionStorage?.setItem('fl-lead', '1');
  } catch {
    /* private mode */
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', channel === 'whatsapp' ? 'whatsapp_click' : 'call_click', params);
    window.gtag('event', 'generate_lead', params);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: channel === 'whatsapp' ? 'whatsapp_click' : 'call_click',
      ...params,
    });
  }

  if (typeof window.fbq === 'function') {
    window.fbq('track', 'Contact', params);
    window.fbq('trackCustom', channel === 'whatsapp' ? 'WhatsAppClick' : 'CallClick', params);
  }
}
