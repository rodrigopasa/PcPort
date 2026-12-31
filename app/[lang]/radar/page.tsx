import type { Metadata } from 'next'
import { Ad } from '@/components/Ads'
import { notFound } from 'next/navigation'
import { getEntries, getCounts } from '@/lib/data'
import { isLang, SITE, SITE_NAME, DICT, entryPath } from '@/lib/i18n'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { Matrix } from '@/components/Matrix'
import { AD_EVERY, toMatrixRows } from '@/lib/matrix'

export const revalidate = 300

type Params = Promise<{ lang: string }>

export function generateStaticParams() {
  return [{ lang: 'pt' }, { lang: 'en' }]
}

const SEO = {
  pt: {
    title: 'Radar: os últimos ports de console para PC',
    description:
      'Todo port de console para PC que a cena lançou, do mais recente ao mais antigo: versão, data, sistemas e o passo a passo de instalação de cada um.',
  },
  en: {
    title: 'Radar: the latest console-to-PC ports',
    description:
      'Every console-to-PC port the scene has shipped, newest first: version, date, supported systems and the install steps for each one.',
  },
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const t = DICT[lang]
  return {
    title: SEO[lang].title,
    description: SEO[lang].description,
    alternates: {
      canonical: `${SITE}/${lang}/radar`,
      languages: {
        'pt-BR': `${SITE}/pt/radar`,
        en: `${SITE}/en/radar`,
        'x-default': `${SITE}/en/radar`,
      },
    },
    openGraph: {
      siteName: SITE_NAME,
      title: SEO[lang].title,
      description: SEO[lang].description,
      images: [`${SITE}/${lang}/opengraph-image`],
    },
  }
}

export default async function RadarPage({ params }: { params: Params }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const [entries, counts] = await Promise.all([getEntries(lang), getCounts()])
  const t = DICT[lang]

  // The newest thirty, as on the home page: the list is long and changes hourly.
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: SEO[lang].title,
    numberOfItems: entries.length,
    itemListElement: entries.slice(0, 30).map((e, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE}${entryPath(lang, e.slug)}`,
      name: e.title,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <SiteHeader lang={lang} counts={counts} />
      <section className="border-b border-hairline">
        <div className="mx-auto max-w-[1400px] px-5 py-10">
          <h1 className="text-[clamp(1.9rem,4.4vw,3.25rem)] leading-[1] font-extrabold tracking-[-0.04em]">
            {t.radar}
          </h1>
          <p className="mt-4 max-w-[68ch] text-[15px] leading-relaxed text-muted">{t.radarLead}</p>
        </div>
      </section>
      <main>
        <Ad unit={1} className="my-8" />
        <Matrix entries={toMatrixRows(entries)} lang={lang} />
        {/* Below a long table nobody reaches it: only short lists close with one. */}
        {entries.length <= AD_EVERY ? <Ad unit={8} className="my-10" /> : null}
      </main>
      <SiteFooter lang={lang} />
    </>
  )
}
