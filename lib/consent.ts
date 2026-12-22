/**
 * The visitor's consent for cookies that are not needed to show the site
 * (LGPD art. 7 I and 8; ANPD cookie guidance, 2022).
 *
 * Two purposes, chosen separately: audience measurement (Google Analytics)
 * and ad personalisation (Google Ad Manager through JoinAds). Until a choice
 * is made both are off: Analytics runs in Google's consent mode without
 * cookies, and ads are requested non-personalised. Ads appear either way;
 * the choice is only whether they may draw on the visitor's history.
 *
 * The choice lives in localStorage on the visitor's device and nowhere else,
 * and it is asked again after a year.
 */

export type Consent = { analytics: boolean; ads: boolean }

export const CONSENT_KEY = 'pcport-consent'
/** Fired on window with the new Consent as detail when the visitor chooses. */
export const CONSENT_EVENT = 'pcport:consent'
/** Fired on window to open the banner again, from the footer. */
export const CONSENT_OPEN = 'pcport:consent-open'
const VERSION = 1
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000

type Stored = { v: number; analytics: boolean; ads: boolean; at: string }

function valid(s: unknown, now: number): s is Stored {
  if (!s || typeof s !== 'object') return false
  const r = s as Stored
  const at = Date.parse(r.at)
  return r.v === VERSION && Number.isFinite(at) && now - at < MAX_AGE_MS
}

/** The stored choice, or null when none was made, it expired or storage is blocked. */
export function readConsent(now = Date.now()): Consent | null {
  try {
    const s: unknown = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null')
    if (!valid(s, now)) return null
    return { analytics: s.analytics === true, ads: s.ads === true }
  } catch {
    return null
  }
}

export function saveConsent(c: Consent) {
  try {
    const s: Stored = { v: VERSION, analytics: c.analytics, ads: c.ads, at: new Date().toISOString() }
    localStorage.setItem(CONSENT_KEY, JSON.stringify(s))
  } catch {
    // Storage blocked: the choice holds for this page and is asked again on the next.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, { detail: c }))
}

/** Google consent mode signals for a choice. No choice is every signal denied. */
export function googleSignals(c: Consent | null) {
  const a = c?.analytics ? 'granted' : 'denied'
  const d = c?.ads ? 'granted' : 'denied'
  return { analytics_storage: a, ad_storage: d, ad_user_data: d, ad_personalization: d } as const
}

/**
 * Consent defaults for Google, set before any Google code loads. It reads the
 * stored choice itself, with the same rules as readConsent, because it runs
 * ahead of React: the JoinAds script loads Analytics and Ad Manager on its
 * own, and consent mode needs its default before the tag's first command,
 * and Ad Manager its privacy setting before the first slot.
 */
export function consentBootstrap() {
  return [
    'window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}',
    'var c=null;try{c=JSON.parse(localStorage.getItem(' + JSON.stringify(CONSENT_KEY) + '))}catch(e){}',
    `var ok=!!c&&c.v===${VERSION}&&Date.now()-Date.parse(c.at)<${MAX_AGE_MS};`,
    "var a=ok&&c.analytics===true?'granted':'denied',d=ok&&c.ads===true?'granted':'denied';",
    "gtag('consent','default',{analytics_storage:a,ad_storage:d,ad_user_data:d,ad_personalization:d});",
    "gtag('set','ads_data_redaction',d==='denied');",
    'window.googletag=window.googletag||{cmd:[]};',
    "googletag.cmd.push(function(){googletag.pubads().setPrivacySettings({nonPersonalizedAds:d!=='granted'})});",
  ].join('')
}
