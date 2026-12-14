import Script from 'next/script';
import { GA_MEASUREMENT_ID, META_PIXEL_ID } from '@/lib/contact';

function safeId(value) {
  return /^[A-Za-z0-9_-]+$/.test(value) ? value : '';
}

export function Analytics() {
  // TODO: Set NEXT_PUBLIC_GA_ID to the GA4 measurement ID.
  const ga = safeId(GA_MEASUREMENT_ID);
  // TODO: Set NEXT_PUBLIC_META_PIXEL_ID to the Meta Pixel ID.
  const pixel = safeId(META_PIXEL_ID);

  return (
    <>
      <Script id="ga4-base" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
          ${ga ? `gtag('js', new Date()); gtag('config', '${ga}');` : ''}
        `}
      </Script>
      {ga ? (
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
      ) : null}
      {pixel ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixel}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}
    </>
  );
}
