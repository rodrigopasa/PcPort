import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { PrivacyPage, privacyMetadata } from '@/components/PrivacyPage'

/** Only `/en/privacy` — the Portuguese page lives at /pt/privacidade. */
type Params = Promise<{ lang: string }>

// Not left fully static: Next would send s-maxage of a year, and the edge kept
// the first version of this page after the text changed (2026-12-22).
export const revalidate = 300

export async function generateStaticParams() {
  return [{ lang: 'en' }]
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { lang } = await params
  return lang === 'en' ? privacyMetadata('en') : {}
}

export default async function Page({ params }: { params: Params }) {
  const { lang } = await params
  if (lang === 'pt') permanentRedirect('/pt/privacidade')
  if (lang !== 'en') notFound()
  return <PrivacyPage lang="en" />
}
