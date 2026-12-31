import type { Entry } from './data'
import { gameYear } from './format'

/**
 * What one row of the catalog table needs, and nothing more.
 *
 * The table is a client component, so whatever it is handed is serialized into
 * the page. Handed whole entries, the home page carried every port's licence,
 * SEO description, platforms, screenshots and full install steps for a table
 * that shows none of them: 1.1 MB of payload in a 1.7 MB page on 2026-12-22.
 */
export type MatrixRow = Pick<
  Entry,
  'id' | 'title' | 'console' | 'author' | 'mechanism' | 'slug' | 'version' | 'releasedAt' | 'releaseUrl' | 'repo' | 'stars'
> & {
  /** The original game's year, for the "game" column. */
  year: string | null
  /** The paragraph shown when a row is opened. */
  summary: string
  /** The first install steps, shown when a row is opened. */
  steps: string[]
}

/** The opened row shows this many install steps. */
const STEPS = 4

/** Rows between two content units in the table (see components/Matrix.tsx). */
export const AD_EVERY = 40

export function toMatrixRows(entries: Entry[]): MatrixRow[] {
  return entries.map((e) => ({
    id: e.id,
    title: e.title,
    console: e.console,
    author: e.author,
    mechanism: e.mechanism,
    slug: e.slug,
    version: e.version,
    releasedAt: e.releasedAt,
    releaseUrl: e.releaseUrl,
    repo: e.repo,
    stars: e.stars,
    year: gameYear(e.gameMeta),
    summary: e.gameMeta?.summary ?? e.repoDescription,
    steps: e.installSteps.slice(0, STEPS),
  }))
}
