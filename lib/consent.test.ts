import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import { CONSENT_KEY, consentBootstrap, googleSignals, readConsent } from './consent'

const DAY = 24 * 60 * 60 * 1000

/** Runs the consent bootstrap against a stored value: what it queued for gtag and for GPT. */
function run(stored: string | null) {
  const ctx: Record<string, unknown> = {
    localStorage: { getItem: (k: string) => (k === CONSENT_KEY ? stored : null) },
  }
  ctx.window = ctx
  vm.createContext(ctx)
  vm.runInContext(consentBootstrap(), ctx)
  // Through JSON: objects made inside the vm have another realm's prototypes.
  const gtag = JSON.parse(JSON.stringify((ctx.dataLayer as IArguments[]).map((a) => Array.from(a)))) as unknown[][]
  // Run GPT's queue against a stub that records the privacy setting.
  let privacy: unknown = null
  const g = ctx.googletag as { cmd: (() => void)[] }
  ;(ctx.googletag as Record<string, unknown>).pubads = () => ({ setPrivacySettings: (p: unknown) => (privacy = p) })
  g.cmd.forEach((f) => f())
  return { gtag, privacy: JSON.parse(JSON.stringify(privacy)) as { nonPersonalizedAds: boolean } }
}

function boot(stored: string | null) {
  return run(stored).gtag
}

function withStorage<T>(stored: string | null, fn: () => T): T {
  const g = globalThis as { localStorage?: unknown }
  const before = g.localStorage
  g.localStorage = { getItem: (k: string) => (k === CONSENT_KEY ? stored : null) }
  try {
    return fn()
  } finally {
    g.localStorage = before
  }
}

const saved = (over: Record<string, unknown>) =>
  JSON.stringify({ v: 1, analytics: true, ads: false, at: new Date().toISOString(), ...over })

test('with no choice, every consent signal starts denied and ads non-personalised', () => {
  const { gtag, privacy } = run(null)
  const d = gtag.find((a) => a[0] === 'consent' && a[1] === 'default')
  assert.deepEqual(d?.[2], googleSignals(null))
  assert.deepEqual(privacy, { nonPersonalizedAds: true })
  // Analytics itself is configured by the JoinAds script, never twice.
  assert.equal(
    gtag.some((a) => a[0] === 'config'),
    false,
  )
})

test('agreeing to ads lifts the non-personalised flag, and only that does', () => {
  assert.deepEqual(run(saved({ ads: true })).privacy, { nonPersonalizedAds: false })
  assert.deepEqual(run(saved({ ads: false })).privacy, { nonPersonalizedAds: true })
})

test('the bootstrap and readConsent read a stored choice the same way', () => {
  for (const stored of [
    saved({}),
    saved({ analytics: false, ads: true }),
    saved({ at: new Date(Date.now() - 400 * DAY).toISOString() }), // expired
    saved({ v: 0 }), // older format
    '{not json',
    null,
  ]) {
    const fromBoot = boot(stored).find((a) => a[0] === 'consent')?.[2]
    const fromRead = googleSignals(withStorage(stored, () => readConsent()))
    assert.deepEqual(fromBoot, fromRead, String(stored))
  }
})

test('each purpose maps to its own signals', () => {
  assert.deepEqual(googleSignals({ analytics: true, ads: false }), {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
})

test('a choice older than a year is asked again', () => {
  const old = saved({ at: new Date(Date.now() - 366 * DAY).toISOString() })
  assert.equal(withStorage(old, () => readConsent()), null)
  assert.deepEqual(withStorage(saved({}), () => readConsent()), { analytics: true, ads: false })
})
