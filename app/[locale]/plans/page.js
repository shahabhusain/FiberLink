import { getTranslations } from 'next-intl/server';
import { FaqList } from '@/components/FaqList';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/LeadForm';
import { PageHero } from '@/components/PageHero';
import { PlanGrid } from '@/components/PlanGrid';
import { assertLocale } from '@/i18n/locale';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

const faqKeys = ['tax', 'included', 'contract', 'install'];

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return pageMetadata({
    locale: params.locale,
    path: '/plans',
    title: t('plansTitle'),
    description: t('plansDescription'),
  });
}

export default async function PlansPage({ params }) {
  const locale = assertLocale(params.locale);
  const plans = await getTranslations('plans');
  const included = await getTranslations('included');
  const nav = await getTranslations('nav');
  const faq = await getTranslations('faq');
  const faqs = faqKeys.map((key) => ({ q: faq(`${key}.q`), a: faq(`${key}.a`) }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: nav('home'), path: '' },
          { name: nav('plans'), path: '/plans' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero eyebrow={plans('eyebrow')} title={plans('title')} subtitle={plans('subtitle')} />
      <section className="mx-auto w-full max-w-6xl px-4 py-14">
        <PlanGrid detailed />
        <p className="mt-8 text-sm text-muted-foreground">
          {included('channels')} · {included('ott')} · {included('wifi')} · {plans('taxIncluded')}
        </p>
        <div className="mt-10">
          <LeadForm placement="plans-form" id="request" />
        </div>
      </section>
      <section className="mx-auto w-full max-w-3xl px-4 pb-20">
        <FaqList title={faq('title')} items={faqs} />
      </section>
    </>
  );
}
