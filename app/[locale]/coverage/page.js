import { getLocale, getTranslations } from 'next-intl/server';
import { AreaChecker } from '@/components/AreaChecker';
import { FaqList } from '@/components/FaqList';
import { JsonLd } from '@/components/JsonLd';
import { PageHero } from '@/components/PageHero';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Link } from '@/i18n/navigation';
import { assertLocale } from '@/i18n/locale';
import { areas, areaName } from '@/lib/areas';
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from '@/lib/seo';

const faqKeys = ['missing', 'wholeCity', 'install'];

export async function generateMetadata({ params }) {
  const t = await getTranslations({ locale: params.locale, namespace: 'meta' });
  return pageMetadata({
    locale: params.locale,
    path: '/coverage',
    title: t('coverageTitle'),
    description: t('coverageDescription'),
  });
}

function AreaGroup({ title, body, group, locale, coverage, wa }) {
  const list = areas.filter((area) => area.group === group);
  return (
    <section className="mt-12">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">{body}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {list.map((area) => {
          const name = areaName(area, locale);
          return (
            <li key={area.id}>
              <WhatsAppButton
                variant="outline"
                size="sm"
                showIcon={false}
                placement="coverage-chip"
                area={area.en}
                ariaLabel={coverage('chipLabel', { area: name })}
                message={wa('areaKnown', { area: name })}
                className="min-h-11"
              >
                {name}
              </WhatsAppButton>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default async function CoveragePage({ params }) {
  const locale = assertLocale(params.locale);
  const activeLocale = await getLocale();
  const coverage = await getTranslations('coverage');
  const nav = await getTranslations('nav');
  const faq = await getTranslations('faq');
  const wa = await getTranslations('wa');
  const faqs = faqKeys.map((key) => ({ q: faq(`${key}.q`), a: faq(`${key}.a`) }));

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd(locale, [
          { name: nav('home'), path: '' },
          { name: nav('coverage'), path: '/coverage' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero eyebrow={coverage('eyebrow')} title={coverage('title')} subtitle={coverage('subtitle')}>
        <AreaChecker placement="coverage-hero" className="max-w-xl" />
      </PageHero>
      <div className="mx-auto w-full max-w-6xl px-4 py-14">
        <AreaGroup
          title={coverage('coreTitle')}
          body={coverage('coreBody')}
          group="core"
          locale={activeLocale}
          coverage={coverage}
          wa={wa}
        />
        <AreaGroup
          title={coverage('askTitle')}
          body={coverage('askBody')}
          group="ask"
          locale={activeLocale}
          coverage={coverage}
          wa={wa}
        />
        <Link href="/contact" className="mt-10 inline-flex text-sm font-semibold text-[#0066FF]">
          {coverage('mapLink')}
        </Link>
      </div>
      <section className="mx-auto w-full max-w-3xl px-4 pb-20">
        <FaqList title={faq('title')} items={faqs} />
      </section>
    </>
  );
}
