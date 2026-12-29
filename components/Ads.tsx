'use client'

/**
 * Google AdSense, publisher ca-pub-9409004870192506, one responsive unit
 * ("port", slot 4578682753) placed wherever the pages call <Ad />.
 *
 * The AdSense script reads each `<ins class="adsbygoogle">` when something is
 * pushed onto `window.adsbygoogle`, and fills it once. Pages here change
 * without a reload, so every unit pushes when it mounts, and a page change
 * mounts new units (the key is the address) instead of reusing a filled one,
 * which AdSense would refuse ("All ins elements … already have ads").
 *
 * The script is added here, after hydration, not as a tag in the HTML: it
 * inserts a script of its own at the top of the head, and React, finding a
 * head that differs from the one it rendered, would rebuild the whole page.
 * The site is tied to the account by the google-adsense-account meta tag.
 *
 * Consent (lib/consent.ts): the defaults are set in the layout before this
 * script loads. Until the visitor agrees, consent mode is denied and every
 * request is non-personalised. A change applies from the next ad request.
 */

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Lang } from '@/lib/db/schema'
import { AD_CLIENT, AD_SLOT, ADSENSE_SRC } from '@/lib/ads'
import { CONSENT_EVENT, CONSENT_OPEN, googleSignals, readConsent, type Consent } from '@/lib/consent'
import { ConsentBanner } from './Consent'

declare global {
  interface Window {
    adsbygoogle: unknown[] & { requestNonPersonalizedAds?: 0 | 1 }
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

function queue() {
  window.adsbygoogle = window.adsbygoogle || []
  return window.adsbygoogle
}

/**
 * Loaded once from the layout: the consent banner, and the bridge from the
 * visitor's choice to Google's consent mode and to AdSense.
 */
export function AdsRuntime({ lang }: { lang: Lang }) {
  const [consent, setConsent] = useState<Consent | null>(null)
  // null: closed. 'ask': no choice yet. 'edit': reopened from the footer.
  const [banner, setBanner] = useState<null | 'ask' | 'edit'>(null)

  useEffect(() => {
    if (document.querySelector(`script[src="${ADSENSE_SRC}"]`)) return
    const tag = document.createElement('script')
    tag.async = true
    tag.src = ADSENSE_SRC
    tag.crossOrigin = 'anonymous'
    document.head.appendChild(tag)
  }, [])

  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    if (!stored) setBanner('ask')
    const changed = (e: Event) => {
      const c = (e as CustomEvent<Consent>).detail
      setConsent(c)
      window.gtag?.('consent', 'update', googleSignals(c))
      window.gtag?.('set', 'ads_data_redaction', !c.ads)
      queue().requestNonPersonalizedAds = c.ads ? 0 : 1
    }
    const reopen = () => setBanner('edit')
    window.addEventListener(CONSENT_EVENT, changed)
    window.addEventListener(CONSENT_OPEN, reopen)
    return () => {
      window.removeEventListener(CONSENT_EVENT, changed)
      window.removeEventListener(CONSENT_OPEN, reopen)
    }
  }, [])

  return banner ? (
    <div style={{ position: 'fixed', zIndex: 2147483646, left: 0, right: 0, bottom: 0 }}>
      <ConsentBanner lang={lang} current={consent} onDone={() => setBanner(null)} />
    </div>
  ) : null
}

function Unit() {
  const ref = useRef<HTMLModElement>(null)
  const pushed = useRef(false)
  useEffect(() => {
    const el = ref.current
    // One push per unit: Strict Mode runs this twice in development, before
    // the script has marked the unit as taken.
    if (!el || pushed.current || el.getAttribute('data-adsbygoogle-status')) return
    pushed.current = true
    try {
      queue().push({})
    } catch {
      // The script refused this unit (blocked, or no room): the box collapses.
    }
  }, [])
  return (
    <ins
      ref={ref}
      className="adsbygoogle"
      style={{ display: 'block' }}
      data-ad-client={AD_CLIENT}
      data-ad-slot={AD_SLOT}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  )
}

/**
 * One ad. The box keeps room for it before it arrives, because an ad that
 * pushes the text down is the largest single cause of layout shift, and
 * collapses when AdSense has nothing to show (globals.css, `.ad-box`).
 */
export function Ad({ className = '' }: { className?: string }) {
  const path = usePathname()
  return (
    <div
      className={`ad-box mx-auto w-full max-w-[970px] ${className}`}
      data-label={path.startsWith('/en') ? 'Advertisement' : 'Publicidade'}
    >
      <Unit key={path} />
    </div>
  )
}
