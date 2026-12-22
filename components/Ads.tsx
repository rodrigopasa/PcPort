'use client'

/**
 * Ads through the JoinAds header script, which runs the whole stack itself:
 * it loads Google Ad Manager and Google Analytics, defines the interstitial
 * and the top anchor, and turns every `<div joinadscode="…">` on the page into
 * an ad slot. This file only places those blocks and adapts the script to a
 * site whose pages change without a reload.
 *
 * Three things the script does not do here on its own, so this file does:
 *
 *  - It replaces each `[joinadscode]` element with one of its own. React must
 *    never own that element, or the next page change would try to remove a
 *    node that is no longer there: each block is markup inside a wrapper, set
 *    once, which is the only node React keeps.
 *  - It reads the blocks once, on load. Its SPA mode would reread them after a
 *    page change, but that mode is off in the configuration JoinAds serves for
 *    pcport.org, so every page change asks it to process the page again, as
 *    that mode would, and steps aside if JoinAds ever turns it on.
 *  - A slot keeps its div id across pages ("Content1" on both), and Ad Manager
 *    refuses a second slot for an id in use, so a block leaving the page
 *    destroys its slot.
 *
 * Consent (lib/consent.ts): the defaults are set before any of this loads, in
 * the layout. Until the visitor agrees, Analytics keeps no cookies and every
 * ad is requested non-personalised (npa=1). The banner sits above the fixed
 * bottom unit and never over it.
 */

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { Lang } from '@/lib/db/schema'
import { CONSENT_EVENT, CONSENT_OPEN, googleSignals, readConsent, type Consent } from '@/lib/consent'
import { ConsentBanner } from './Consent'

/** The header script JoinAds issued for pcport.org on 2026-12-22. */
const HEADER_SCRIPT = 'https://cdn.joinads.me/myad3876375245.js'

/** The content units sold by the network. Each may appear once per page. */
export type AdUnit = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9

/* eslint-disable @typescript-eslint/no-explicit-any */
type Gpt = any
declare global {
  interface Window {
    googletag: Gpt
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
    /** The JoinAds core, once its header script has run. */
    wrapper?: { processAds?: () => Promise<unknown>; config?: { spa?: { enabled?: boolean } } }
  }
}

function gpt(): Gpt {
  window.googletag = window.googletag || { cmd: [] }
  return window.googletag
}

/**
 * Non-personalised ads unless the visitor agreed. setPrivacySettings, not the
 * newer setConfig({ privacyTreatments }): on 2026-12-22 only this one put
 * `npa=1` on the ad request, which is the flag Ad Manager acts on.
 */
function personalise(c: Consent | null) {
  gpt().cmd.push(() => window.googletag.pubads().setPrivacySettings({ nonPersonalizedAds: !c?.ads }))
}

function destroySlot(id: string) {
  const g = gpt()
  g.cmd.push(() => {
    const gone = g.pubads().getSlots().filter((s: Gpt) => s.getSlotElementId() === id)
    if (gone.length) g.destroySlots(gone)
  })
}

/**
 * The markup JoinAds reads. Set as HTML so React owns only the wrapper: the
 * script swaps the inner element for its own, and React never looks inside.
 */
function Block({ code, attrs = {} }: { code: string; attrs?: Record<string, string> }) {
  const extra = Object.entries(attrs)
    .map(([k, v]) => ` ${k}="${v}"`)
    .join('')
  return <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: `<div joinadscode="${code}"${extra}></div>` }} />
}

/** The fixed unit's box, when it is anchored at the bottom and showing. */
function bottomAdHeight(): number {
  let el = document.getElementById('Fixed')?.parentElement ?? null
  while (el && el !== document.body) {
    const s = getComputedStyle(el)
    if (s.position === 'fixed') return s.display === 'none' || s.bottom !== '0px' ? 0 : el.offsetHeight
    el = el.parentElement
  }
  return 0
}

/**
 * Loaded once from the layout: the header script, the fixed bottom unit, the
 * consent banner, and the page change handling described above.
 */
export function AdsRuntime({ lang }: { lang: Lang }) {
  const path = usePathname()
  const [mobile, setMobile] = useState<boolean | null>(null)
  const [consent, setConsent] = useState<Consent | null>(null)
  // null: closed. 'ask': no choice yet. 'edit': reopened from the footer.
  const [banner, setBanner] = useState<null | 'ask' | 'edit'>(null)
  const [lift, setLift] = useState(0)
  const first = useRef(true)

  useEffect(() => {
    setMobile(window.matchMedia('(max-width: 767px)').matches)
  }, [])

  // The stored choice, the banner when there is none, and every later change.
  useEffect(() => {
    const stored = readConsent()
    setConsent(stored)
    if (!stored) setBanner('ask')
    const changed = (e: Event) => {
      const c = (e as CustomEvent<Consent>).detail
      setConsent(c)
      window.gtag?.('consent', 'update', googleSignals(c))
      window.gtag?.('set', 'ads_data_redaction', !c.ads)
      personalise(c)
    }
    const reopen = () => setBanner('edit')
    window.addEventListener(CONSENT_EVENT, changed)
    window.addEventListener(CONSENT_OPEN, reopen)
    return () => {
      window.removeEventListener(CONSENT_EVENT, changed)
      window.removeEventListener(CONSENT_OPEN, reopen)
    }
  }, [])

  // While the banner is up, it rides on top of the fixed unit, whose height
  // is known only once an ad fills it (and is zero when none does).
  useEffect(() => {
    if (!banner) return
    const measure = () => setLift(bottomAdHeight())
    measure()
    const timer = window.setInterval(measure, 1000)
    return () => window.clearInterval(timer)
  }, [banner])

  // A page change: let the new page's blocks reach the DOM, then have the
  // script read them. The first page is the script's own load.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const frame = window.requestAnimationFrame(() => {
      const w = window.wrapper
      if (w?.config?.spa?.enabled) return
      w?.processAds?.().catch(() => {})
    })
    return () => window.cancelAnimationFrame(frame)
  }, [path])

  return (
    <>
      <Script src={HEADER_SCRIPT} strategy="afterInteractive" />

      {/* Kept at the bottom, under the page, as before the switch: the
          network's default would put it at the top, on the Google anchor. */}
      <Block code="Fixed" attrs={{ 'fixed-position': 'bottom', refresh: 'true' }} />

      {mobile !== null ? <style>{`body{padding-bottom:${mobile ? 56 : 96}px}`}</style> : null}

      {banner ? (
        <div style={{ position: 'fixed', zIndex: 9996, left: 0, right: 0, bottom: lift }}>
          <ConsentBanner lang={lang} current={consent} detailed={banner === 'edit'} onDone={() => setBanner(null)} />
        </div>
      ) : null}
    </>
  )
}

/**
 * One content unit. The box keeps its height before the ad arrives: an ad
 * that pushes the text down is the largest single cause of layout shift, and
 * layout shift is a ranking input. 320px is the largest size, 336x280, with
 * the label the script draws above and the rule below.
 */
export function Ad({ unit, className = '' }: { unit: AdUnit; className?: string }) {
  const id = `Content${unit}`
  useEffect(() => () => destroySlot(id), [id])

  return (
    <div className={`mx-auto w-full max-w-[336px] ${className}`} aria-label="Publicidade" style={{ minHeight: 320 }}>
      <Block code={id} attrs={{ lazyload: 'true', refresh: 'true' }} />
    </div>
  )
}
