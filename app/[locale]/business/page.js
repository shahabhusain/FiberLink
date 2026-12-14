import { Building2, Cable, MapPinned, Server } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { CallButton } from '@/components/CallButton';
import { FaqList } from '@/components/FaqList';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/LeadForm';
import { PageHero } from '@/components/PageHero';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Link } from '@/i18n/navigation';
import { assertLocale } from '@/i18n/locale';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

const faqKeys = ['quote', 'staticIp', 'branches'];
const caps = [
  { icon: Cable, title: 'cap1Title', body: 'cap1Body' },
  { icon: Server, title: 'cap2Title', body: 'cap2Body' },
  { icon: Building2, title: 'cap3Title', body: 'cap3Body' },
  { icon: MapPinned, title: 'cap4Title', body: 'cap4Body' },
];

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return pageMetadata({
    locale: params.locale,
    path: '/business',
    title: t('businessTitle'),
    description: t('businessDescription'),
  });
}

export default async function BusinessPage({ params }) {
  const locale = assertLocale(params.locale);
  const business = await getTranslations('business');
  const nav = await getTranslations('nav');
  const cta = await getTranslations('cta');
  const faq = await getTranslations('faq');
  const wa = await getTranslations('wa');
  const faqs = faqKeys.map((key) => ({ q: faq(`${key}.q`), a: faq(`${key}.a`) }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: nav('home'), path: '' },
          { name: nav('business'), path: '/business' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero eyebrow={business('eyebrow')} title={business('title')} subtitle={business('subtitle')}>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton placement="business-hero" size="lg" message={wa('business')}>
            {cta('talkBusiness')}
          </WhatsAppButton>
          <CallButton placement="business-hero" size="lg" />
        </div>
        <p className="mt-4 text-sm">
          <Link href="/plans" className="font-semibold text-[#0066FF]">
            {business('homeLink')}
          </Link>
        </p>
      </PageHero>
      <section className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-14 md:grid-cols-2">
        {caps.map((item) => (
          <article key={item.title} className="rounded-3xl border border-border bg-card p-6">
            <item.icon className="h-5 w-5 text-[#0066FF]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl">{business(item.title)}</h2>
            <p className="mt-2 text-muted-foreground">{business(item.body)}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto w-full max-w-6xl px-4 pb-8">
        <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
          <h2 className="text-2xl">{business('briefTitle')}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{business('briefBody')}</p>
          <h2 className="mt-8 text-2xl">{business('whereTitle')}</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">{business('whereBody')}</p>
          <WhatsAppButton className="mt-6" placement="business-brief" message={wa('business')}>
            {cta('whatsapp')}
          </WhatsAppButton>
        </div>
        <div className="mt-8">
          <LeadForm placement="business-form" defaultType="business" id="request" />
        </div>
      </section>
      <section className="mx-auto w-full max-w-3xl px-4 py-14">
        <FaqList title={faq('title')} items={faqs} />
      </section>
    </>
  );
}
