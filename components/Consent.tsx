'use client'

/**
 * The consent banner and the footer control that reopens it.
 *
 * Not a modal: the page stays usable behind it and nothing is blocked while it
 * waits. There is one purpose to ask about, ad personalisation, so the banner
 * is the question and two answers: accept and decline are the same control at
 * the same weight, side by side, as the ANPD asks. Reopened from the footer,
 * it also says which answer is in force.
 */

import Link from 'next/link'
import { useId } from 'react'
import type { Lang } from '@/lib/db/schema'
import { privacyPath } from '@/lib/i18n'
import { CONSENT_OPEN, saveConsent, type Consent } from '@/lib/consent'

const COPY = {
  pt: {
    region: 'Cookies e privacidade',
    lead:
      'Os anúncios do Google mantêm o site grátis e aparecem de qualquer jeito. Com a sua permissão, o Google pode usar cookies e o seu histórico de navegação para escolhê-los.',
    policy: 'Política de privacidade',
    accept: 'Aceitar',
    decline: 'Recusar',
    now: (on: boolean) => (on ? 'Hoje: anúncios personalizados permitidos.' : 'Hoje: anúncios personalizados recusados.'),
  },
  en: {
    region: 'Cookies and privacy',
    lead:
      'Google ads keep this site free and appear either way. With your permission, Google may use cookies and your browsing history to choose them.',
    policy: 'Privacy policy',
    accept: 'Accept',
    decline: 'Decline',
    now: (on: boolean) => (on ? 'Currently: personalised ads allowed.' : 'Currently: personalised ads declined.'),
  },
} as const

const button =
  'inline-flex h-10 items-center justify-center rounded-[2px] border border-hairline-strong px-5 text-[13px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-raise'

export function ConsentBanner({
  lang,
  current,
  onDone,
}: {
  lang: Lang
  /** The choice already stored, when the footer reopened the banner. */
  current: Consent | null
  onDone: () => void
}) {
  const t = COPY[lang]
  const titleId = useId()

  const choose = (ads: boolean) => {
    saveConsent({ analytics: false, ads })
    onDone()
  }

  return (
    <section
      aria-labelledby={titleId}
      className="pointer-events-auto w-full border-t border-hairline-strong bg-ground text-left"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-4 lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="max-w-[78ch]">
          <h2 id={titleId} className="sr-only">
            {t.region}
          </h2>
          <p className="text-[13px] leading-relaxed text-muted">
            {t.lead}{' '}
            <Link
              href={privacyPath(lang)}
              className="text-ink underline decoration-hairline-strong underline-offset-4 hover:decoration-ink"
            >
              {t.policy}
            </Link>
          </p>
          {current ? <p className="mt-1 text-[12px] text-faint">{t.now(current.ads)}</p> : null}
        </div>

        <div className="mt-3 flex shrink-0 flex-wrap items-center gap-2 lg:mt-0">
          <button type="button" className={button} onClick={() => choose(false)}>
            {t.decline}
          </button>
          <button type="button" className={button} onClick={() => choose(true)}>
            {t.accept}
          </button>
        </div>
      </div>
    </section>
  )
}

/** "Cookie preferences" in the footer: withdrawing must be as easy as agreeing. */
export function ConsentLink({
  label,
  className = 'text-left text-[13px] text-muted hover:text-ink',
}: {
  label: string
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN))}
      className={className}
    >
      {label}
    </button>
  )
}
