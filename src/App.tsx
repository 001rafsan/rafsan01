import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { CONTENT, Locale, ProjectItem } from './data/content'
import { FolderClipDefs } from './components/BrandMark'
import { Navbar, RouteId } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { WorkSection } from './components/WorkSection'
import { ServicesSection } from './components/ServicesSection'
import { ProcessSection } from './components/ProcessSection'
import { FounderSection } from './components/FounderSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { PostLaunchSection } from './components/PostLaunchSection'
import { FaqSection } from './components/FaqSection'
import { FinalCtaSection } from './components/FinalCtaSection'
import { Footer } from './components/Footer'
import { ChatWidget } from './components/ChatWidget'
import { ContactPage } from './components/SubPages'
import { ProjectPage } from './components/ProjectPage'
import { WorkCategory, WorkPage } from './components/WorkPage'
import { ServicesPage } from './components/ServicesPage'
import { AboutPage } from './components/AboutPage'
import { PageTransition } from './components/PageTransition'
import { Preloader } from './components/Preloader'
import { findProject, getNextProject, getProjectMedia } from './data/projects'
import { playProjectSlide, playProjectZoom, playProjectZoomBack } from './lib/projectZoom'
import { jumpTo, setLenis } from './lib/scroll'
import type { SitePage } from './lib/search'
import {
  loadScrolls,
  PageEntry,
  pushEntry,
  readEntry,
  replaceEntry,
  samePage,
  saveScrolls,
} from './lib/history'

// Search window and its word lists: loaded when the visitor reaches for them
const loadSearch = () => import('./components/SiteSearch')
const SiteSearch = lazy(loadSearch)

// OVRA easeInOutCubic curve for calm 1.6s section glides
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

const ROUTE_TRANSITION_LABEL: Record<RouteId, string> = {
  home: 'rafsan',
  work: 'work',
  services: 'services',
  about: 'about',
  contact: 'contact',
  case: 'project',
}

interface PendingNav {
  route: RouteId
  anchor?: string
  project?: ProjectItem | null
  /** Set when the browser already moved in its history: show this entry, don't add one */
  entry?: PageEntry
}

/** First page: whatever the address bar / refresh asks for */
const readFirstPage = () => {
  const entry = readEntry()
  if (entry.route !== 'case') return { entry, project: null }
  const project = findProject(entry.slug, entry.home, CONTENT.en.work.projects)
  if (project) return { entry, project }
  const fallback: PageEntry = { i: entry.i, route: 'work' }
  replaceEntry(fallback)
  return { entry: fallback, project: null }
}

export default function App() {
  const [first] = useState(readFirstPage)
  const [locale, setLocale] = useState<Locale>('en')
  const [route, setRoute] = useState<RouteId>(first.entry.route)
  const [workCategory, setWorkCategory] = useState<WorkCategory>(first.entry.category || 'all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(first.project)
  const [hideNavInFooter, setHideNavInFooter] = useState(false)
  const [searching, setSearching] = useState(false)
  const footerRef = useRef<HTMLElement | null>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const lastStepRef = useRef(0)

  // Cuberto + OVRA page transition state
  const [transitioning, setTransitioning] = useState(false)
  const [transitionLabel, setTransitionLabel] = useState('rafsan')
  const [entry, setEntry] = useState<'zoom' | 'next'>('zoom')
  const [reverse, setReverse] = useState(false)
  const pendingNavRef = useRef<PendingNav | null>(null)

  // Browser history: the entry on screen, and the scroll position of every visited one
  const entryRef = useRef<PageEntry>(first.entry)
  const scrollsRef = useRef<Record<number, number>>({})
  const busyRef = useRef(false)

  const content = CONTENT[locale]

  // Smooth scroll: quick response, short glide
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarseTouch = window.matchMedia(
      '(max-width: 1023px), (hover: none) and (pointer: coarse)'
    ).matches
    if (prefersReduced || isCoarseTouch) return

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.13,
      wheelMultiplier: 1.15,
      smoothWheel: true,
    })
    lenisRef.current = lenis
    setLenis(lenis)

    return () => {
      lenis.destroy()
      lenisRef.current = null
      setLenis(null)
    }
  }, [])

  // OVRA-style ArrowDown / PageDown / ArrowUp / PageUp section glide (1.6s easeInOutCubic)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (transitioning) return
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return

      let dir = 0
      if (e.key === 'ArrowDown' || e.key === 'PageDown') dir = 1
      else if (e.key === 'ArrowUp' || e.key === 'PageUp') dir = -1
      else return

      const now = performance.now()
      if (now - lastStepRef.current < 900) return

      const main = document.getElementById('main')
      if (!main) return
      const sections = Array.from(main.querySelectorAll<HTMLElement>(':scope > section, :scope > div > section'))
      if (sections.length === 0) return

      e.preventDefault()
      lastStepRef.current = now

      const currentY = window.scrollY
      const threshold = 90

      if (dir === 1) {
        const next = sections.find((s) => s.getBoundingClientRect().top + currentY > currentY + threshold)
        const targetEl = next || footerRef.current
        if (targetEl) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(targetEl, { duration: 1.6, easing: easeInOutCubic })
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' })
          }
        }
      } else {
        const prevs = sections.filter((s) => s.getBoundingClientRect().top + currentY < currentY - threshold)
        const targetEl = prevs[prevs.length - 1]
        if (targetEl) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(targetEl, { duration: 1.6, easing: easeInOutCubic })
          } else {
            targetEl.scrollIntoView({ behavior: 'smooth' })
          }
        } else {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { duration: 1.6, easing: easeInOutCubic })
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [transitioning, route])

  useEffect(() => {
    const titles: Record<RouteId, string> = {
      home: content.metaTitle,
      work: `Work | Rafsan · Digital Product Studio`,
      services: `Services | Rafsan · Digital Product Studio`,
      about: `About Rafsan | Rafsan · Digital Product Studio`,
      contact: `Contact | Rafsan · Digital Product Studio`,
      case: `${selectedProject?.title || 'Case Study'} | Rafsan · Digital Product Studio`,
    }
    document.title = titles[route]
    document.documentElement.lang = locale
  }, [content.metaTitle, locale, route, selectedProject])

  // Hide floating navbar when footer rises into top 35% of viewport
  useEffect(() => {
    const onScroll = () => {
      const el = footerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      setHideNavInFooter(rect.top < window.innerHeight * 0.35)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [route])

  const localeRef = useRef(locale)
  localeRef.current = locale
  const syncRef = useRef<() => void>(() => {})
  /** An animation finished: unlock, and catch up if Back was pressed meanwhile */
  const settle = useCallback(() => {
    busyRef.current = false
    // Next tick: lets the finished curtain unmount before another one starts
    window.setTimeout(() => syncRef.current(), 40)
  }, [])

  const commitNavigation = useCallback((
    { route: nextRoute, anchor, project, entry: existing }: PendingNav
  ) => {
    const scrolls = scrollsRef.current
    scrolls[entryRef.current.i] = window.scrollY
    if (existing) {
      entryRef.current = existing
    } else {
      const i = readEntry(entryRef.current).i + 1
      const isCase = nextRoute === 'case' && project
      entryRef.current = {
        i,
        route: nextRoute,
        ...(isCase && {
          slug: project.slug,
          home: CONTENT.en.work.projects.concat(CONTENT.fr.work.projects).includes(project),
        }),
      }
      // A new page cuts off everything that was "forward"
      Object.keys(scrolls).forEach((k) => Number(k) >= i && delete scrolls[Number(k)])
      pushEntry(entryRef.current)
    }

    setRoute(nextRoute)
    if (nextRoute === 'case' && project) {
      setSelectedProject(project)
    } else if (nextRoute !== 'case') {
      setSelectedProject(null)
    }

    requestAnimationFrame(() => {
      if (existing) {
        // Project pages always start at their beginning
        if (nextRoute !== 'case') jumpTo(scrolls[existing.i] ?? 0)
        return
      }
      if (anchor) {
        const target = document.getElementById(anchor)
        if (target) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(target, { duration: 1.4, easing: easeInOutCubic })
          } else {
            target.scrollIntoView({ behavior: 'smooth' })
          }
          return
        }
      }
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true })
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    })
  }, [])

  /** Moves the page on screen to `target`, an entry the browser history already points at */
  const showEntry = useCallback((target: PageEntry) => {
    const from = entryRef.current
    const back = target.i <= from.i
    const project =
      target.route === 'case'
        ? findProject(target.slug, target.home, CONTENT[localeRef.current].work.projects)
        : null
    const nav: PendingNav =
      target.route === 'case' && !project
        ? { route: 'work', entry: { i: target.i, route: 'work' } }
        : { route: target.route, project, entry: target }
    const commit = () => commitNavigation(nav)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    busyRef.current = true
    setEntry('zoom')
    if (!reduced && from.route === 'case' && project) {
      playProjectSlide(getProjectMedia(project).color, back ? 'left' : 'right', commit).finally(settle)
      return
    }
    const leaving = from.route === 'case' && findProject(from.slug, from.home, CONTENT.en.work.projects)
    if (!reduced && back && leaving && (nav.route === 'work' || nav.route === 'home')) {
      // Opening in reverse: the project shrinks back into its card
      playProjectZoomBack(getProjectMedia(leaving).color, commit, () =>
        document.querySelector<HTMLElement>(`[data-zoom="${leaving.slug}"]`)
      ).finally(settle)
      return
    }
    setReverse(back)
    pendingNavRef.current = nav
    setTransitionLabel(ROUTE_TRANSITION_LABEL[nav.route])
    setTransitioning(true)
  }, [commitNavigation, settle])

  /** Browser back / forward (also mouse side buttons and phone back swipe) */
  const syncWithHistory = useCallback(() => {
    if (busyRef.current) return // settle() looks again when the running animation ends
    const current = entryRef.current
    const target = readEntry(current)
    // An address like #/skills names its tab; on the way back the tab stays as it was left
    if (target.category && scrollsRef.current[target.i] === undefined) setWorkCategory(target.category)
    if (target.i === current.i && samePage(target, current)) return
    if (samePage(target, current)) {
      // Same page, other position (in-page anchor)
      scrollsRef.current[current.i] = window.scrollY
      entryRef.current = target
      const y = scrollsRef.current[target.i]
      if (target.i < current.i && y !== undefined) jumpTo(y)
      return
    }
    showEntry(target)
  }, [showEntry])
  syncRef.current = syncWithHistory

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.addEventListener('popstate', syncWithHistory)
    return () => window.removeEventListener('popstate', syncWithHistory)
  }, [syncWithHistory])

  // A refresh keeps its place, as it did before we took over scroll restoration
  useEffect(() => {
    scrollsRef.current = loadScrolls()
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    const { i, route: r } = entryRef.current
    let id = 0
    if (nav && nav.type !== 'navigate' && r !== 'case' && scrollsRef.current[i])
      id = requestAnimationFrame(() => jumpTo(scrollsRef.current[i]))
    else if (entryRef.current.category)
      id = requestAnimationFrame(() => {
        const tabs = document.getElementById('work-categories')
        if (tabs) jumpTo(tabs.getBoundingClientRect().top + window.scrollY - 72)
      })
    const onHide = () => {
      scrollsRef.current[entryRef.current.i] = window.scrollY
      saveScrolls(scrollsRef.current)
    }
    window.addEventListener('pagehide', onHide)
    return () => {
      cancelAnimationFrame(id)
      window.removeEventListener('pagehide', onHide)
    }
  }, [])

  const hintSearch = useCallback(() => {
    loadSearch().catch(() => {})
  }, [])
  /** A page left open during an update asks for a file that is gone: a reload brings the new one */
  const openSearch = useCallback(() => {
    loadSearch().then(
      () => setSearching(true),
      () => window.location.reload()
    )
  }, [])

  // "/" or Ctrl K opens the search from anywhere, unless the visitor is typing
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName) || el?.isContentEditable
      const combo = (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'k'
      if (!combo && (typing || e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey)) return
      e.preventDefault()
      openSearch()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openSearch])

  const openPage = (page: SitePage) => {
    if (page.category && page.category !== 'all') handleOpenWorkCategory(page.category)
    else handleNavigate(page.route, page.anchor)
  }

  const handleBack = () => {
    if (transitioning || busyRef.current) return
    const current = entryRef.current
    if (current.i > 0) {
      window.history.back()
      return
    }
    // Opened straight from a link: nothing to go back to, so go one level up
    const parent: PageEntry = { i: 0, route: current.route === 'case' ? 'work' : 'home' }
    replaceEntry(parent)
    delete scrollsRef.current[0]
    showEntry(parent)
  }

  const handleOpenWorkCategory = (category: WorkCategory) => {
    setWorkCategory(category)
    handleNavigate('work', 'work-categories')
  }

  const handleNavigate = (nextRoute: RouteId, anchor?: string) => {
    if (nextRoute === 'work' && !anchor) {
      setWorkCategory('all')
    }
    if (nextRoute === route && !anchor) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.6, easing: easeInOutCubic })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    if (nextRoute === route && anchor) {
      const target = document.getElementById(anchor)
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { duration: 1.6, easing: easeInOutCubic })
        } else {
          target.scrollIntoView({ behavior: 'smooth' })
        }
      }
      return
    }

    if (transitioning || busyRef.current) return
    busyRef.current = true
    setReverse(false)
    pendingNavRef.current = { route: nextRoute, anchor }
    setTransitionLabel(ROUTE_TRANSITION_LABEL[nextRoute])
    setTransitioning(true)
  }

  const handleSelectProject = (project: ProjectItem, source?: HTMLElement | null) => {
    if (transitioning || busyRef.current) return
    busyRef.current = true
    setEntry('zoom')
    setReverse(false)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (source && !reduced) {
      // Dive into the clicked card
      playProjectZoom(source, getProjectMedia(project).color, () =>
        commitNavigation({ route: 'case', project })
      ).finally(settle)
      return
    }
    pendingNavRef.current = { route: 'case', project }
    setTransitionLabel('project')
    setTransitioning(true)
  }

  const handleNextProject = useCallback((project: ProjectItem) => {
    if (busyRef.current) return
    setEntry('next')
    commitNavigation({ route: 'case', project })
  }, [commitNavigation])

  const handleTransitionMidpoint = useCallback(() => {
    const pending = pendingNavRef.current
    if (!pending) return
    commitNavigation(pending)
  }, [commitNavigation])

  const handleTransitionComplete = useCallback(() => {
    setTransitioning(false)
    pendingNavRef.current = null
    settle()
  }, [settle])

  const activeProject = selectedProject || content.work.projects[0]

  return (
    <div className="min-h-screen bg-[#000000]">
      <FolderClipDefs />

      {/* Starting Liquid Text-Fill Splash (mamunwifi.net style) */}
      <Preloader />

      {/* Cuberto Curved Curtain + OVRA Vertical Strip-Mask Page Transition */}
      <PageTransition
        active={transitioning}
        label={transitionLabel}
        reverse={reverse}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />

      <Navbar
        content={content}
        locale={locale}
        setLocale={setLocale}
        activeRoute={route}
        onNavigate={handleNavigate}
        hideInFooter={hideNavInFooter && route !== 'case'}
        backLabel={route === 'home' ? undefined : locale === 'fr' ? 'Retour' : 'Back'}
        onBack={handleBack}
        onSearch={openSearch}
        onSearchHint={hintSearch}
      />

      {searching && (
        <Suspense fallback={null}>
          <SiteSearch
            locale={locale}
            onClose={() => setSearching(false)}
            onSelectProject={handleSelectProject}
            onOpenPage={openPage}
          />
        </Suspense>
      )}

      <main id="main" className={`main-sheet ${route === 'case' ? 'main-sheet-flat' : ''}`}>
        {route === 'home' && (
          <>
            <HeroSection content={content} onNavigate={handleNavigate} />
              <WorkSection
                content={content}
                locale={locale}
                onSelectProject={handleSelectProject}
                onOpenCategory={handleOpenWorkCategory}
                onNavigate={handleNavigate}
              />
              <ServicesSection content={content} onNavigate={handleNavigate} />
            <ProcessSection content={content} onNavigate={handleNavigate} />
              <FounderSection content={content} onNavigate={handleNavigate} />
            <TestimonialsSection content={content} onSelectProject={handleSelectProject} />
              <PostLaunchSection content={content} />
              <FaqSection content={content} />
            <FinalCtaSection content={content} onNavigate={handleNavigate} />
          </>
        )}

        {route === 'work' && (
          <>
            <WorkPage
              content={content}
              locale={locale}
              category={workCategory}
              onCategory={setWorkCategory}
              onSearch={openSearch}
              revealReady={!transitioning}
              onSelectProject={handleSelectProject}
              onNavigate={handleNavigate}
            />
            <FinalCtaSection content={content} onNavigate={handleNavigate} />
          </>
        )}

        {route === 'services' && (
          <>
            <ServicesPage content={content} locale={locale} onNavigate={handleNavigate} />
            <FinalCtaSection content={content} onNavigate={handleNavigate} />
          </>
        )}

        {route === 'about' && (
          <>
            <AboutPage
              content={content}
              locale={locale}
              onNavigate={handleNavigate}
              onSelectProject={handleSelectProject}
            />
            <FinalCtaSection content={content} onNavigate={handleNavigate} />
          </>
        )}

        {route === 'contact' && <ContactPage content={content} />}

        {route === 'case' && (
          <ProjectPage
            key={`${activeProject.slug}-${activeProject.title}`}
            project={activeProject}
            next={getNextProject(activeProject, content.work.projects)}
            entry={entry}
            onNext={handleNextProject}
          />
        )}
      </main>

      {/* The project page ends in its own "Next project" panel */}
      {route !== 'case' && (
        <>
          <Footer content={content} onNavigate={handleNavigate} footerRef={footerRef} />
          <ChatWidget content={content} onNavigate={handleNavigate} />
        </>
      )}
    </div>
  )
}
