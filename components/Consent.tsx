'use client'

/**
 * The consent banner and the footer control that reopens it.
 *
 * Not a modal: the page stays usable behind it and nothing is blocked while it
 * waits. Accept and decline are the same control at the same weight, side by
 * side, as the ANPD asks; "choose" opens the two purposes one by one. It sits
 * in the fixed column above the bottom ad unit (see AdsRuntime), so it never
 * covers an ad and an ad never covers it.
 */

import Link from 'next/link'
import { useId, useState } from 'react'
import type { Lang } from '@/lib/db/schema'
import { privacyPath } from '@/lib/i18n'
import { CONSENT_OPEN, saveConsent, type Consent } from '@/lib/consent'

const COPY = {
  pt: {
    region: 'Cookies e privacidade',
    lead:
      'Usamos cookies do Google para medir as visitas e para os anúncios que mantêm o site grátis. Os anúncios aparecem de qualquer jeito; com a sua permissão, podem ser escolhidos pelo seu histórico de navegação.',
    policy: 'Política de privacidade',
    accept: 'Aceitar',
    decline: 'Recusar',
    choose: 'Escolher',
    save: 'Salvar escolha',
    analytics: ['Medição de audiência', 'Google Analytics conta páginas vistas e de onde vêm as visitas.'],
    ads: ['Anúncios personalizados', 'O Google pode usar o seu histórico para escolher os anúncios.'],
  },
  en: {
    region: 'Cookies and privacy',
    lead:
      'We use Google cookies to measure visits and for the ads that keep this site free. Ads appear either way; with your permission, they may be chosen from your browsing history.',
    policy: 'Privacy policy',
    accept: 'Accept',
    decline: 'Decline',
    choose: 'Choose',
    save: 'Save choice',
    analytics: ['Audience measurement', 'Google Analytics counts page views and where visits come from.'],
    ads: ['Personalised ads', 'Google may use your history to choose the ads.'],
  },
} as const

const button =
  'inline-flex h-10 items-center justify-center rounded-[2px] border border-hairline-strong px-5 text-[13px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-raise'

export function ConsentBanner({
  lang,
  current,
  detailed,
  onDone,
}: {
  lang: Lang
  /** The choice already stored, when the footer reopened the banner. */
  current: Consent | null
  /** Open straight on the two purposes (reopened from the footer). */
  detailed: boolean
  onDone: () => void
}) {
  const t = COPY[lang]
  const [open, setOpen] = useState(detailed)
  const [pick, setPick] = useState<Consent>(current ?? { analytics: false, ads: false })
  const titleId = useId()

  const choose = (c: Consent) => {
    saveConsent(c)
    onDone()
  }

  return (
    <section
      aria-labelledby={titleId}
      className="pointer-events-auto w-full border-t border-hairline-strong bg-ground text-left"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-4 lg:flex lg:items-start lg:justify-between lg:gap-10">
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

          {open ? (
            <fieldset className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              <legend className="sr-only">{t.choose}</legend>
              {(['analytics', 'ads'] as const).map((k) => (
                <label key={k} className="flex cursor-pointer gap-3 py-1">
                  <input
                    type="checkbox"
                    checked={pick[k]}
                    onChange={(e) => setPick({ ...pick, [k]: e.target.checked })}
                    className="mt-0.5 size-4 shrink-0 accent-native"
                  />
                  <span>
                    <span className="block text-[13px] font-medium text-ink">{t[k][0]}</span>
                    <span className="block text-[12px] leading-snug text-faint">{t[k][1]}</span>
                  </span>
                </label>
              ))}
            </fieldset>
          ) : null}
        </div>

        <div className="mt-3 flex shrink-0 flex-wrap items-center gap-2 lg:mt-0">
          {open ? (
            <button type="button" className={button} onClick={() => choose(pick)}>
              {t.save}
            </button>
          ) : (
            <button
              type="button"
              className="h-10 px-2 text-[13px] text-muted underline decoration-hairline-strong underline-offset-4 hover:text-ink"
              onClick={() => setOpen(true)}
            >
              {t.choose}
            </button>
          )}
          <button type="button" className={button} onClick={() => choose({ analytics: false, ads: false })}>
            {t.decline}
          </button>
          <button type="button" className={button} onClick={() => choose({ analytics: true, ads: true })}>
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
