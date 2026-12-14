import { Check, Clapperboard, CreditCard, House, MapPinned, Plug, Tv, Wifi } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { AreaChecker } from '@/components/AreaChecker';
import { FaqList } from '@/components/FaqList';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/LeadForm';
import { PlanGrid } from '@/components/PlanGrid';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Link } from '@/i18n/navigation';
import { assertLocale } from '@/i18n/locale';
import { areas, areaName } from '@/lib/areas';
import { formatPkr } from '@/lib/plans';
import { faqJsonLd, pageMetadata } from '@/lib/seo';

const previewIds = ['hayatabad', 'university-town', 'saddar', 'gulbahar', 'tehkal', 'cantt', 'board', 'warsak-road'];
const extras = [
  { icon: Tv, key: 'channels' },
  { icon: Clapperboard, key: 'ott' },
  { icon: Wifi, key: 'wifi' },
];
const faqKeys = ['tax', 'included', 'forms', 'install', 'business'];

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return pageMetadata({
    locale: params.locale,
    path: '',
    title: `${t('homeTitle')} · ${t('siteName')}`,
    description: t('homeDescription'),
  });
}

export default async function HomePage({ params }) {
  const locale = assertLocale(params.locale);
  const hero = await getTranslations('hero');
  const included = await getTranslations('included');
  const steps = await getTranslations('steps');
  const plans = await getTranslations('plans');
  const coverage = await getTranslations('coverage');
  const business = await getTranslations('business');
  const cta = await getTranslations('cta');
  const faq = await getTranslations('faq');
  const wa = await getTranslations('wa');
  const reasons = await getTranslations('reasons');
  const ready = await getTranslations('ready');
  const nav = await getTranslations('nav');
  const faqs = faqKeys.map((key) => ({ q: faq(`${key}.q`), a: faq(`${key}.a`) }));
  const preview = areas.filter((area) => previewIds.includes(area.id));
  const newPrice = formatPkr(2900);

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <section className="relative overflow-hidden border-b border-border">
        <div className="fiber-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold text-[#0066FF]">{hero('eyebrow')}</p>
            <h1 className="mt-3 max-w-xl text-4xl text-balance sm:text-6xl">{hero('title')}</h1>
            <p className="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">{hero('subtitle')}</p>
            <ul className="mt-6 grid gap-2 text-sm sm:grid-cols-3">
              {[hero('tax'), hero('channels'), hero('reach')].map((item) => (
                <li key={item} className="flex items-center gap-2 rounded-2xl border border-border bg-card/80 px-3 py-2">
                  <Check className="h-4 w-4 text-[#0066FF]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <AreaChecker placement="home-hero" className="mt-8 max-w-xl" />
            <p className="mt-4 max-w-xl text-sm text-muted-foreground">
              {hero('noForms')}{' '}
              <Link href="#request" className="font-semibold text-[#0066FF]">
                {nav('apply')}
              </Link>
            </p>
          </div>
          <div className="rounded-[2rem] border border-border bg-card/90 p-6 shadow-xl">
            <p className="text-sm font-semibold text-[#0066FF]">{hero('spotlightEyebrow')}</p>
            <p className="mt-4 text-6xl font-semibold tracking-tight" dir="ltr">
              20<span className="ms-2 text-2xl font-medium text-muted-foreground">Mbps</span>
            </p>
            <p className="mt-3 text-3xl font-semibold" dir="ltr">
              {newPrice}
              <span className="ms-2 text-base font-medium text-muted-foreground">{plans('perMonth')}</span>
            </p>
            <p className="mt-1 text-sm font-medium text-[#0066FF]">{plans('taxIncluded')}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{hero('spotlightBody')}</p>
            <svg viewBox="0 0 520 140" className="mt-4 hidden h-24 w-full sm:block" fill="none" aria-hidden="true">
              <path d="M8 100C90 96 120 36 210 34C310 32 330 88 512 28" stroke="#0066FF" strokeWidth="3" />
              <path d="M8 116C100 112 140 58 240 56C350 54 360 96 512 58" stroke="#7AABFF" strokeWidth="2" />
              <circle cx="512" cy="28" r="6" fill="#0066FF" className="animate-pulseglow" />
            </svg>
            <WhatsAppButton
              className="mt-4 w-full"
              size="lg"
              placement="hero-spotlight"
              plan={20}
              message={wa('plan', { mbps: 20, price: newPrice })}
            >
              {cta('getPlan')}
            </WhatsAppButton>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold text-[#0066FF]">{included('eyebrow')}</p>
        <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{included('title')}</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">{included('subtitle')}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {extras.map((item) => (
            <article key={item.key} className="rounded-3xl border border-border bg-card p-5">
              <item.icon className="h-5 w-5 text-[#0066FF]" aria-hidden="true" />
              <h3 className="mt-4 text-xl">{included(item.key)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{included(`${item.key}Body`)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[#0066FF]">{plans('eyebrow')}</p>
              <h2 className="mt-2 text-3xl text-balance sm:text-4xl">{plans('title')}</h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">{plans('homeTeaser')}</p>
            </div>
            <Link href="/plans" className="text-sm font-semibold text-[#0066FF]">
              {plans('allPlans')}
            </Link>
          </div>
          <div className="mt-8">
            <PlanGrid />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold text-[#0066FF]">{reasons('eyebrow')}</p>
        <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{reasons('title')}</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            ['priceTitle', 'priceBody'],
            ['visitTitle', 'visitBody'],
            ['extrasTitle', 'extrasBody'],
            ['localTitle', 'localBody'],
          ].map(([title, body]) => (
            <article key={title} className="rounded-3xl border border-border bg-card p-5">
              <h3 className="text-xl">{reasons(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reasons(body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold text-[#0066FF]">{ready('eyebrow')}</p>
          <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{ready('title')}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [CreditCard, 'cnicTitle', 'cnicBody'],
              [House, 'adultTitle', 'adultBody'],
              [Plug, 'powerTitle', 'powerBody'],
              [MapPinned, 'accessTitle', 'accessBody'],
            ].map(([Icon, title, body]) => (
              <li key={title} className="rounded-3xl border border-border bg-background p-5">
                <Icon className="h-5 w-5 text-[#0066FF]" aria-hidden="true" />
                <h3 className="mt-4 text-lg">{ready(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ready(body)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <p className="text-sm font-semibold text-[#0066FF]">{steps('eyebrow')}</p>
        <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{steps('title')}</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ['01', 'oneTitle', 'oneBody'],
            ['02', 'twoTitle', 'twoBody'],
            ['03', 'threeTitle', 'threeBody'],
          ].map(([number, title, body]) => (
            <li key={number} className="rounded-3xl border border-border bg-card p-5">
              <span className="text-sm font-semibold text-[#0066FF]" dir="ltr">
                {number}
              </span>
              <h3 className="mt-3 text-xl">{steps(title)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{steps(body)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 pb-4">
        <LeadForm placement="home-form" id="request" />
      </section>

      <section className="border-y border-border">
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          <p className="text-sm font-semibold text-[#0066FF]">{coverage('eyebrow')}</p>
          <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{coverage('title')}</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {preview.map((area) => (
              <li key={area.id}>
                <Link
                  href="/coverage"
                  className="inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm hover:border-[#0066FF]"
                >
                  {areaName(area, locale)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/coverage" className="mt-6 inline-flex text-sm font-semibold text-[#0066FF]">
            {coverage('browse')}
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="rounded-[2rem] bg-[#0A1F44] px-6 py-10 text-white sm:px-10">
          <p className="text-sm font-semibold text-[#9CC4FF]">{business('eyebrow')}</p>
          <h2 className="mt-2 max-w-2xl text-3xl text-balance sm:text-4xl">{business('title')}</h2>
          <p className="mt-3 max-w-2xl text-white/75">{business('subtitle')}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton placement="home-business" message={wa('business')}>
              {cta('talkBusiness')}
            </WhatsAppButton>
            <Link
              href="/business"
              className="inline-flex h-11 items-center rounded-full border border-white/20 px-4 text-sm font-semibold"
            >
              {business('eyebrow')}
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 pb-20">
        <FaqList title={faq('title')} items={faqs} />
      </section>
    </>
  );
}
