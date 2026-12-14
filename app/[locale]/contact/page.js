import { Clock, MapPin } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { CallButton } from '@/components/CallButton';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/LeadForm';
import { PageHero } from '@/components/PageHero';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { assertLocale } from '@/i18n/locale';
import { ADDRESS_LINES, HOURS, MAP_EMBED_URL, MAP_LINK, PHONE_DISPLAY } from '@/lib/contact';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return pageMetadata({
    locale: params.locale,
    path: '/contact',
    title: t('contactTitle'),
    description: t('contactDescription'),
  });
}

export default async function ContactPage({ params }) {
  const locale = assertLocale(params.locale);
  const contact = await getTranslations('contact');
  const nav = await getTranslations('nav');
  const wa = await getTranslations('wa');

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: nav('home'), path: '' },
          { name: nav('contact'), path: '/contact' },
        ])}
      />
      <PageHero eyebrow={contact('eyebrow')} title={contact('title')} subtitle={contact('subtitle')} />
      <section className="mx-auto w-full max-w-6xl px-4 pt-14">
        <LeadForm placement="contact-form" id="request" />
      </section>
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-14 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] border border-border bg-card p-6">
          <p className="text-sm font-semibold text-muted-foreground">{contact('phoneLabel')}</p>
          <p className="mt-2 text-3xl font-semibold" dir="ltr">
            {PHONE_DISPLAY}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <CallButton placement="contact" size="lg" />
            <WhatsAppButton placement="contact" size="lg" message={wa('general')} />
          </div>
          <div className="mt-8 flex gap-3">
            <Clock className="mt-1 h-5 w-5 text-[#0066FF]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">{contact('hoursLabel')}</p>
              <p className="text-muted-foreground" dir="ltr">
                {HOURS.days} · {HOURS.time}
              </p>
            </div>
          </div>
          <div className="mt-5 flex gap-3">
            <MapPin className="mt-1 h-5 w-5 text-[#0066FF]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold">{contact('addressLabel')}</p>
              {ADDRESS_LINES.map((line) => (
                <p key={line} className="text-muted-foreground">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
        <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
          {/* TODO: Replace MAP_EMBED_URL with FiberLink's Google Place embed. */}
          <iframe
            title={contact('mapTitle')}
            src={MAP_EMBED_URL}
            className="h-80 w-full border-0 sm:h-full sm:min-h-[28rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl px-4 pb-16">
        <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0066FF]">
          {contact('mapLink')}
        </a>
        <p className="mt-2 text-sm text-muted-foreground">{contact('mapNote')}</p>
      </div>
    </>
  );
}
