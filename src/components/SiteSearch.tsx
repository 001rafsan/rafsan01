import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react'
import { Locale, ProjectItem } from '../data/content'
import { FEATURED_SITES, GITHUB_PROJECTS } from '../data/githubProjects'
import { getLenis } from '../lib/scroll'
import { markHits, searchSite, SitePage, SKILLS, SKILLS_PAGE, skillText, skillUrl } from '../lib/search'

interface SiteSearchProps {
  locale: Locale
  onClose: () => void
  onSelectProject: (project: ProjectItem) => void
  onOpenPage: (page: SitePage) => void
}

/** One line of the list, whatever it leads to */
interface Row {
  key: string
  href: string
  title: string
  text: string
  image?: string
  /** Opens GitHub in a new tab */
  away?: boolean
  open?: () => void
}
interface Group {
  name: string
  score: number
  rows: Row[]
}

const EXAMPLES = ['contrast', '3D', 'বাংলা', 'payment', 'pharmacy', 'cricket']

const Marked: React.FC<{ text: string; query: string }> = ({ text, query }) => (
  <>
    {markHits(text, query).map((p, i) => (p.hit ? <mark key={i}>{p.text}</mark> : <React.Fragment key={i}>{p.text}</React.Fragment>))}
  </>
)

/** Search window over projects, skills and pages. Opens from the header button, "/" or Ctrl K. */
export const SiteSearch: React.FC<SiteSearchProps> = ({ locale, onClose, onSelectProject, onOpenPage }) => {
  const isFr = locale === 'fr'
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const typed = query.trim()

  useEffect(() => {
    const d = dialog.current
    if (d && !d.open) d.showModal()
    getLenis()?.stop()
    return () => getLenis()?.start()
  }, [])

  const { groups, partial, total } = useMemo(() => {
    const project = (p: ProjectItem): Row => ({
      key: `p-${p.slug}`,
      href: `#/project/${p.slug}`,
      title: p.title,
      text: p.subtitle,
      image: p.thumbs[0],
      open: () => onSelectProject(p),
    })
    const page = (p: SitePage): Row => ({
      key: `g-${p.title}`,
      href: p.category === 'skills' ? '#/skills' : `#/${p.route}`,
      title: p.title,
      text: p.text,
      open: () => onOpenPage(p),
    })
    if (!typed) {
      return {
        groups: [
          { name: isFr ? 'Nouveaux sites' : 'New websites', score: 0, rows: FEATURED_SITES.map(project) },
          { name: 'Skills', score: 0, rows: [page(SKILLS_PAGE)] },
        ] as Group[],
        partial: false,
        total: 0,
      }
    }
    const found = searchSite(typed)
    const all: Group[] = [
      { name: isFr ? 'Projets' : 'Projects', score: found.projects[0]?.score || 0, rows: found.projects.map((h) => project(h.item)) },
      {
        name: 'Skills',
        score: found.skills[0]?.score || 0,
        rows: found.skills.map(({ item: s }) => ({ key: `s-${s.name}`, href: skillUrl(s), title: s.title, text: skillText(s), away: true })),
      },
      { name: 'Pages', score: found.pages[0]?.score || 0, rows: found.pages.map((h) => page(h.item)) },
    ]
    return { groups: all.filter((g) => g.rows.length).sort((a, b) => b.score - a.score), partial: found.partial, total: found.total }
  }, [typed, isFr, onSelectProject, onOpenPage])

  const rows = groups.flatMap((g) => g.rows)

  const change = (value: string) => {
    setQuery(value)
    setActive(0)
    list.current?.scrollTo(0, 0)
  }

  const move = (to: number) => {
    if (!rows.length) return
    const next = (to + rows.length) % rows.length
    setActive(next)
    // The first row also brings its heading back into view
    if (next === 0) list.current?.scrollTo(0, 0)
    else document.getElementById(`ss-row-${next}`)?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    // The page behind listens to the arrow keys too
    e.stopPropagation()
    if (e.nativeEvent.isComposing) return
    if (e.key === 'ArrowDown') move(active + 1)
    else if (e.key === 'ArrowUp') move(active - 1)
    else if (e.key === 'Enter' && e.target instanceof HTMLInputElement) document.getElementById(`ss-row-${active}`)?.click()
    else return
    e.preventDefault()
  }

  let n = -1
  return (
    <dialog
      ref={dialog}
      className="ss"
      aria-label={isFr ? 'Rechercher sur le site' : 'Search the site'}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <div className="ss-box">
        <div className="ss-top">
          <Search className="w-5 h-5 shrink-0" aria-hidden="true" />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            autoFocus
            value={query}
            onChange={(e) => change(e.target.value)}
            placeholder={isFr ? 'Projets, skills, pages…' : 'Projects, skills, pages…'}
            role="combobox"
            aria-expanded={rows.length > 0}
            aria-controls="ss-list"
            aria-autocomplete="list"
            aria-activedescendant={rows.length ? `ss-row-${active}` : undefined}
            aria-label={isFr ? 'Mot-clé' : 'Keyword'}
          />
          <button type="button" className="ss-close" onClick={() => dialog.current?.close()} aria-label={isFr ? 'Fermer' : 'Close search'}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div ref={list} className="ss-list" data-lenis-prevent>
          {!typed && (
            <div className="ss-try">
              <p>
                {isFr
                  ? `${GITHUB_PROJECTS.length} projets et ${SKILLS.length} skills, au même endroit. Essayez :`
                  : `${GITHUB_PROJECTS.length} projects and ${SKILLS.length} skills in one place. Try:`}
              </p>
              <div>
                {EXAMPLES.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => {
                      change(w)
                      dialog.current?.querySelector('input')?.focus()
                    }}
                  >
                    {w}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className={typed ? 'ss-count' : 'sr-only'} role="status">
            {!typed
              ? ''
              : !total
              ? isFr
                ? `Rien pour « ${typed} ». Essayez un mot plus court.`
                : `Nothing for “${typed}”. Try a shorter or more general word.`
              : partial
              ? isFr
                ? `Aucun résultat avec tous les mots. ${total} avec l’un d’eux :`
                : `Nothing has all of these words. ${total} with one of them:`
              : isFr
              ? `${total} résultat${total > 1 ? 's' : ''}`
              : `${total} result${total > 1 ? 's' : ''}`}
          </p>

          <div id="ss-list" role="listbox" aria-label={isFr ? 'Résultats' : 'Results'}>
            {groups.map((g) => (
              <div key={g.name} role="group" aria-label={g.name}>
                <p className="ss-group" aria-hidden="true">
                  {g.name}
                  {typed && <span>{g.rows.length}</span>}
                </p>
                {g.rows.map((r) => {
                  const i = ++n
                  const Arrow = r.away ? ArrowUpRight : ArrowRight
                  return (
                    <a
                      key={r.key}
                      id={`ss-row-${i}`}
                      role="option"
                      aria-selected={i === active}
                      tabIndex={-1}
                      className="ss-row"
                      href={r.href}
                      {...(r.away && { target: '_blank', rel: 'noreferrer' })}
                      onMouseMove={() => i !== active && setActive(i)}
                      onClick={(e) => {
                        if (!r.open || e.metaKey || e.ctrlKey || e.shiftKey) return
                        e.preventDefault()
                        dialog.current?.close()
                        r.open()
                      }}
                    >
                      {r.image && <img src={r.image} alt="" loading="lazy" decoding="async" />}
                      <span className="ss-words">
                        <span className="ss-title">
                          <Marked text={r.title} query={typed} />
                        </span>
                        <span className="ss-text">
                          <Marked text={r.text} query={typed} />
                        </span>
                      </span>
                      {r.away && <span className="ss-away">GitHub</span>}
                      <Arrow className="ss-arrow" aria-hidden="true" />
                    </a>
                  )
                })}
              </div>
            ))}
          </div>
        </div>

        <p className="ss-keys" aria-hidden="true">
          <span><kbd>↑</kbd><kbd>↓</kbd> {isFr ? 'choisir' : 'choose'}</span>
          <span><kbd>Enter</kbd> {isFr ? 'ouvrir' : 'open'}</span>
          <span><kbd>Esc</kbd> {isFr ? 'fermer' : 'close'}</span>
        </p>
      </div>
    </dialog>
  )
}

export default SiteSearch
