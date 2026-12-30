import React, { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ExternalLink, Github, Search } from 'lucide-react'
import { Locale, ProjectItem, SiteContent } from '../data/content'
import { ExtendedProject, getProjectMedia } from '../data/projects'
import { FEATURED_SITES, GITHUB_PROJECTS, GithubShowcaseProject } from '../data/githubProjects'
import { useHoverPan } from '../lib/useHoverPan'
import { canBendCards, CardSurface } from './fx/CardSurface'
import { RollTitle } from './fx/RollTitle'
import { Scramble } from './fx/Scramble'
import { SplitReveal } from './fx/SplitReveal'
import { Warp } from './fx/Warp'
import { RouteId } from './Navbar'
import { NewSites } from './NewSites'

// 100 descriptions: loaded only when the Skills tab opens
const SkillsLibrary = lazy(() => import('./SkillsLibrary'))

export type WorkCategory = 'all' | 'mobile' | 'game' | 'website' | 'skills' | 'features'

export const WORK_CATEGORIES: { id: WorkCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'mobile', label: 'Mobile App' },
  { id: 'game', label: 'Game' },
  { id: 'website', label: 'Website' },
  { id: 'skills', label: 'Skills' },
  { id: 'features', label: 'Features' },
]

interface WorkPageProps {
  content: SiteContent
  locale: Locale
  category: WorkCategory
  onCategory: (category: WorkCategory) => void
  onSearch: () => void
  revealReady?: boolean
  onSelectProject: (project: ProjectItem, source?: HTMLElement | null) => void
  onNavigate: (route: RouteId, anchor?: string) => void
}

/** Wide media card for real github.com/001rafsan projects. Bends on scroll: CardSurface on desktop, Warp elsewhere */
const GithubProjectCard: React.FC<{
  project: GithubShowcaseProject
  onSelect: WorkPageProps['onSelectProject']
  surface: boolean
}> = ({ project, onSelect, surface }) => {
  const frame = useRef<HTMLDivElement>(null)
  const { image, handlers } = useHoverPan()
  const cover = project.thumbs[0] || getProjectMedia(project).cover
  const Shell = surface ? 'div' : Warp

  return (
    <Shell>
      <div className="group flex flex-col">
        <a
          href={`#/project/${project.slug}`}
          className="wk-card block cursor-pointer"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return
            e.preventDefault()
            onSelect(project, frame.current)
          }}
          {...handlers}
        >
          <div ref={frame} data-card data-zoom={project.slug} className="wk-frame relative">
            <img ref={image} src={cover} alt={project.title} loading="lazy" decoding="async" />
          </div>
          <div className="mt-4">
            <Scramble className="wk-tags !mt-0 !pt-0">{project.category.replace(/·/g, '•')}</Scramble>
          </div>
          <div className="wk-title mt-1">
            <ArrowRight className="wk-arrow" aria-hidden="true" />
            <RollTitle>{project.title}</RollTitle>
          </div>
          <p className="mt-0.5 text-[14.5px] leading-snug text-[#4f5350]">
            {project.subtitle} · {project.year}
          </p>
        </a>

        {/* Quick Repo / Live Links */}
        <div className="mt-3 flex flex-wrap items-center gap-3 font-sans text-[12.5px] font-medium">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#000000] hover:text-[#7c3aed] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub Repo</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-[#6d28d9] hover:text-[#4c1d95] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      </div>
    </Shell>
  )
}

export const WorkPage: React.FC<WorkPageProps> = ({
  content,
  locale,
  category: activeCategory,
  onCategory: setActiveCategory,
  onSearch,
  revealReady = true,
  onSelectProject,
  onNavigate,
}) => {
  const isFr = locale === 'fr'
  const page = useRef<HTMLDivElement>(null)
  const [surface, setSurface] = useState(canBendCards)
  const dropSurface = useCallback(() => setSurface(false), [])

  const filtered = useMemo(() => {
    const grid = GITHUB_PROJECTS.filter((p) => !p.featured)
    if (activeCategory === 'all') return grid
    return grid.filter((p) => p.workCategory === activeCategory)
  }, [activeCategory])
  const showNewSites = FEATURED_SITES.length > 0 && (activeCategory === 'all' || activeCategory === 'website')

  const counts = useMemo(() => {
    const map: Record<WorkCategory, number> = {
      all: GITHUB_PROJECTS.length,
      mobile: 0,
      game: 0,
      website: 0,
      skills: 0,
      features: 0,
    }
    for (const p of GITHUB_PROJECTS) {
      map[p.workCategory]++
    }
    // The tab opens the library of 100 skills, so that is the number to show
    map.skills = 100
    return map
  }, [])

  const sectionLabel =
    activeCategory === 'all'
      ? `MORE PROJECTS · ${filtered.length}`
      : activeCategory === 'mobile'
      ? `MOBILE APPS · ${filtered.length}`
      : activeCategory === 'game'
      ? `GAMES COLLECTION · ${filtered.length}`
      : activeCategory === 'website'
      ? `MORE WEBSITES & DASHBOARDS · ${filtered.length}`
      : activeCategory === 'skills'
      ? `SKILLS & EXTENSIONS · ${filtered.length}`
      : `NFC & FEATURES · ${filtered.length}`

  return (
    <div ref={page} className="relative pt-20 md:pt-24 pb-16 max-w-[1400px] mx-auto px-6 md:px-10">
      {surface && <CardSurface root={page} onFail={dropSurface} />}
      {/* Page Hero */}
      <header className="pt-10 md:pt-16 pb-10 md:pb-12">
        <div className="flex items-end justify-between gap-6">
          <SplitReveal
            as="h1"
            play={revealReady}
            step={38}
            className="font-display font-medium uppercase text-[clamp(52px,13.2vw,200px)] leading-[0.92] tracking-[-0.055em] text-[#000000]"
          >
            {isFr ? 'Projets' : 'Projects'}
          </SplitReveal>
          <ArrowDownRight
            className="hidden sm:block w-[clamp(40px,6vw,92px)] h-[clamp(40px,6vw,92px)] stroke-[1.1] shrink-0 mb-[1vw]"
            aria-hidden="true"
          />
        </div>

        <p className="mt-6 text-[17px] md:text-[18.5px] leading-[1.68] text-[#4f5350] max-w-[640px]">
          {isFr
            ? 'Vrais projets de github.com/001rafsan : applications mobiles, 31 jeux web, sites, 100 skills IA et outils NFC.'
            : 'Real builds from github.com/001rafsan — Watch24BD mobile admin, rboard keyboard, NFC engines, 100 AI skills, websites, and 31 playable RUNO games.'}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-5">
          <button
            onClick={() => onNavigate('contact', 'contact-options')}
            className="lime-cta-group cursor-pointer"
          >
            <span className="lime-cta-pill px-7 h-[52px] inline-flex items-center text-[15px]">
              {content.nav.bookCall}
            </span>
            <span className="lime-cta-circle w-[52px] h-[52px]">
              <ArrowRight className="w-[18px] h-[18px] stroke-[2.2]" />
            </span>
          </button>

          <a
            href="https://github.com/001rafsan"
            target="_blank"
            rel="noreferrer"
            className="font-ui inline-flex items-center gap-2 text-[15px] font-medium text-[#000000] hover:text-[#7c3aed] transition-colors px-2 py-2"
          >
            <Github className="w-4 h-4" />
            <span>github.com/001rafsan</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <button type="button" onClick={onSearch} className="wk-search" aria-haspopup="dialog">
          <Search className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>
            {isFr
              ? `Rechercher dans ${GITHUB_PROJECTS.length} projets et 100 skills`
              : `Search ${GITHUB_PROJECTS.length} projects and 100 skills`}
          </span>
          <kbd aria-hidden="true">/</kbd>
        </button>

        {/* 5 Animated Category Filter Tabs + All */}
        <div
          id="work-categories"
          className="mt-8 pt-6 scroll-mt-[72px] border-t border-[#e1e3e1] flex flex-wrap items-center gap-2.5 sm:gap-3"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {WORK_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-5 py-2.5 rounded-full font-display font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] transition-colors duration-300 cursor-pointer border inline-flex items-center gap-2 ${
                  isActive
                    ? 'text-white border-[#9333ea]'
                    : 'text-[#000000] bg-white/85 border-[#e1e3e1] hover:border-[#9333ea]/60 hover:text-[#6d28d9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="work-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#9333ea] shadow-[0_8px_22px_-6px_rgba(147,51,234,0.55)]"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 text-[11px] font-semibold px-1.5 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-[#f3e8ff] text-[#6d28d9]'
                  }`}
                >
                  {counts[cat.id]}
                </span>
              </button>
            )
          })}
        </div>
      </header>

      {showNewSites && <NewSites locale={locale} onSelectProject={onSelectProject} />}
      {activeCategory === 'all' && (
        <section className="wk-one-place" aria-label={isFr ? 'Bibliothèque de skills' : 'Skills library'}>
          <div>
            <SplitReveal
              as="h2"
              className="font-display font-medium text-[36px] md:text-[50px] leading-[1.04] tracking-[-0.035em] text-[#000000]"
            >
              {isFr ? '100 skills, au même endroit.' : '100 skills, now in one place.'}
            </SplitReveal>
          </div>
          <div>
            <p>
              {isFr
                ? 'Interface, 3D, sécurité, jeux, bangla : tous mes skills pour agents IA sont réunis dans une seule bibliothèque. Tapez un mot-clé pour trouver le bon.'
                : 'Interface, 3D, security, games, Bangla: all my skills for AI agents now sit in one library. Type a keyword to find the right one.'}
            </p>
            <div>
              <button type="button" className="wk-find" onClick={onSearch}>
                <Search className="w-4 h-4" aria-hidden="true" />
                {isFr ? 'Rechercher' : 'Search the skills'}
              </button>
              <button
                type="button"
                className="wk-see"
                onClick={() => {
                  setActiveCategory('skills')
                  requestAnimationFrame(() => onNavigate('work', 'work-categories'))
                }}
              >
                {isFr ? 'Voir les 100' : 'See all 100'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}
      {activeCategory === 'skills' && (
        <Suspense fallback={<div className="min-h-[900px]" />}>
          <SkillsLibrary locale={locale} />
        </Suspense>
      )}

      {/* Filtered GitHub Projects Grid */}
      <section className="py-10 md:py-14">
        <div className="mb-12">
          <p className="font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-3">
            {sectionLabel}
          </p>
          <SplitReveal as="h2" className="font-display font-medium text-[36px] md:text-[50px] leading-[1.04] tracking-[-0.035em] text-[#000000]">
            {activeCategory === 'game'
              ? 'Built to play online.'
              : activeCategory === 'mobile'
              ? 'Mobile apps & admin tools.'
              : activeCategory === 'skills'
              ? 'Agent skills & extensions.'
              : activeCategory === 'features'
              ? 'NFC engines & features.'
              : activeCategory === 'website'
              ? 'Live web builds.'
              : 'Built by Towfiqul Rafsan.'}
          </SplitReveal>
          <div className="mt-4 flex items-start gap-2.5 text-[15px] leading-[1.65] text-[#5e5e5e] max-w-[680px]">
            <Github className="w-4 h-4 text-[#7c3aed] shrink-0 mt-1" aria-hidden="true" />
            <p>
              Every card links to its GitHub repository, and to the live site or game where there is one, on{' '}
              <span className="text-[#6d28d9] font-medium">github.com/001rafsan</span>.
            </p>
          </div>
        </div>

        <motion.div
          layout
          data-card-grid
          className="grid grid-cols-1 md:grid-cols-2 gap-x-6 lg:gap-x-9 gap-y-14 md:gap-y-20"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project: ExtendedProject & GithubShowcaseProject) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 22, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                <GithubProjectCard project={project} onSelect={onSelectProject} surface={surface} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  )
}
