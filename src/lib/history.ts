import type { RouteId } from '../components/Navbar'
import type { WorkCategory } from '../components/WorkPage'

/** One page in the browser's back / forward list */
export interface PageEntry {
  /** Position in the list, so we know if a jump goes back or forward */
  i: number
  route: RouteId
  slug?: string
  /** Project opened from the home folders (they share slugs with the Work page list) */
  home?: boolean
  /** Work page opened on one tab: the address #/skills */
  category?: WorkCategory
}

const ROUTES: RouteId[] = ['home', 'work', 'services', 'about', 'contact']
const SCROLL_KEY = 'page-scroll'

export const samePage = (a: PageEntry, b: PageEntry) =>
  a.route === b.route && a.slug === b.slug && Boolean(a.home) === Boolean(b.home)

const urlFor = (e: PageEntry) => {
  const base = window.location.pathname + window.location.search
  if (e.route === 'home') return base
  return e.route === 'case' ? `${base}#/project/${e.slug}` : `${base}#/${e.route}`
}

const parseHash = (): Omit<PageEntry, 'i'> | null => {
  const hash = window.location.hash
  if (!hash) return { route: 'home' }
  const [, name, slug] = hash.match(/^#\/([^/]*)\/?(.*)$/) || []
  if (name === 'project' && slug) return { route: 'case', slug: decodeURIComponent(slug) }
  if (name === '') return { route: 'home' }
  if (name === 'skills') return { route: 'work', category: 'skills' }
  return ROUTES.includes(name as RouteId) ? { route: name as RouteId } : null
}

export const pushEntry = (e: PageEntry) => window.history.pushState({ page: e }, '', urlFor(e))
export const replaceEntry = (e: PageEntry) => window.history.replaceState({ page: e }, '', urlFor(e))

/**
 * The page the browser is on now. Entries we did not create (typed address,
 * in-page #anchor) are stamped so later back / forward steps know their place.
 */
export const readEntry = (current?: PageEntry): PageEntry => {
  const saved = window.history.state?.page as PageEntry | undefined
  if (saved) return saved
  const parsed = parseHash() ?? (current ? { ...current } : { route: 'home' as RouteId })
  const entry: PageEntry = { ...parsed, i: current ? current.i + 1 : 0 }
  window.history.replaceState({ page: entry }, '')
  return entry
}

export const loadScrolls = (): Record<number, number> => {
  try {
    return JSON.parse(sessionStorage.getItem(SCROLL_KEY) || '{}')
  } catch {
    return {}
  }
}

export const saveScrolls = (s: Record<number, number>) => {
  try {
    sessionStorage.setItem(SCROLL_KEY, JSON.stringify(s))
  } catch {
    /* private mode: only the refresh position is lost */
  }
}
