import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { PrivacyPage, privacyMetadata } from '@/components/PrivacyPage'

/** Only `/pt/privacidade` — the English page lives at /en/privacy. */
type Params = Promise<{ lang: string }>

// Not left fully static: Next would send s-maxage of a year, and the edge kept
// the first version of this page after the text changed (2026-12-22).
export const revalidate = 300

export async function generateStaticParams() {
  return [{ lang: 'pt' }]
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params
  return lang === 'pt' ? privacyMetadata('pt') : {}
}

export default async function Page({ params }: { params: Params }) {
  const { lang } = await params
  if (lang === 'en') permanentRedirect('/en/privacy')
  if (lang !== 'pt') notFound()
  return <PrivacyPage lang="pt" />
}
