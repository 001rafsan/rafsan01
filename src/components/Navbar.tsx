import React, { useState, useEffect, useRef } from 'react'
import { ArrowLeft, Menu, Search, X } from 'lucide-react'
import { Locale, SiteContent } from '../data/content'
import { onScrollFrame } from '../lib/scroll'

export type RouteId = 'home' | 'work' | 'services' | 'about' | 'contact' | 'case'

interface NavbarProps {
  content: SiteContent
  locale: Locale
  setLocale: (l: Locale) => void
  activeRoute: RouteId
  onNavigate: (route: RouteId, anchor?: string) => void
  hideInFooter: boolean
  /** Shows a Back pill (every page except home) */
  backLabel?: string
  onBack?: () => void
  onSearch: () => void
  /** Fetches the search window before it is needed */
  onSearchHint: () => void
}

/**
 * Slimmer, centered floating header bar (4th pic refinements):
 * - Left: Transparent "rafsan" wordmark (no logo icon, no pill box)
 * - Center: Mathematically centered glass nav pill (Home | Work | Services | About | Contact)
 * - Right: Electric Purple "Book a free call" button (EN pill removed)
 */
export const Navbar: React.FC<NavbarProps> = ({
  content,
  locale,
  setLocale,
  activeRoute,
  onNavigate,
  hideInFooter,
  backLabel,
  onBack,
  onSearch,
  onSearchHint,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)
  const [overDark, setOverDark] = useState(false)
  const brandRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let max = 0
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight
    }
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)

    // Contrast check reads layout, so it runs at most ~8x per second instead of every frame
    const checkContrast = () => {
      // Detect dark section beneath the transparent "rafsan" wordmark so it flips Black <-> White cleanly
      const btn = brandRef.current
      if (btn) {
        const rect = btn.getBoundingClientRect()
        // Check contrast across the center nav area so transparent links remain crisp on light & dark
        const samplePoints = [
          [rect.left + rect.width / 2, rect.top + rect.height / 2],
          [window.innerWidth / 2, rect.top + rect.height / 2],
        ]
        let isDark = false
        for (const [sampleX, sampleY] of samplePoints) {
          const stack = document.elementsFromPoint(sampleX, sampleY)
          for (const el of stack) {
            if (
              el === btn ||
              el.closest('.appiex-header') ||
              el.closest('[data-curtain]') ||
              el.closest('[aria-label="Loading Towfiqul Rafsan"]')
            ) {
              continue
            }
            const cls = el.className?.toString() || ''
            if (
              cls.includes('bg-purple-grid') ||
              cls.includes('bg-dark-grid') ||
              cls.includes('bg-dark-dots') ||
              cls.includes('bg-testimonials-grid') ||
              cls.includes('bg-footer-grid') ||
              cls.includes('pj-stage')
            ) {
              isDark = true
              break
            }
            const bg = getComputedStyle(el).backgroundColor
            const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)
            if (m) {
              const alpha = m[4] === undefined ? 1 : parseFloat(m[4])
              if (alpha > 0.45) {
                const lum = 0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]
                if (lum < 110) isDark = true
                break
              }
            }
          }
          if (isDark) break
        }
        setOverDark(isDark)
      }
    }
    let lastCheck = 0
    let trailing = 0
    const off = onScrollFrame(({ y }) => {
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`
      }
      const now = performance.now()
      if (now - lastCheck < 125) return
      lastCheck = now
      checkContrast()
      window.clearTimeout(trailing)
      trailing = window.setTimeout(checkContrast, 160)
    })
    const t1 = window.setTimeout(checkContrast, 120)
    const t2 = window.setTimeout(checkContrast, 700)
    return () => {
      off()
      ro.disconnect()
      window.clearTimeout(trailing)
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [activeRoute])

  const navItems: { id: RouteId; label: string }[] = [
    { id: 'home', label: content.nav.home },
    { id: 'work', label: content.nav.work },
    { id: 'services', label: content.nav.services },
    { id: 'about', label: content.nav.about },
    { id: 'contact', label: content.nav.contact },
  ]

  const isNavActive = (id: RouteId) => {
    if (id === 'work' && activeRoute === 'case') return true
    return activeRoute === id
  }

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <div
        className="scroll-progress"
        ref={progressRef}
        style={{ width: '100%', transform: 'scaleX(0)' }}
      />

      {/* Slimmer Transparent Floating Header Bar — Centered Nav Pill */}
      <header className={`appiex-header ${hideInFooter ? 'nav-hidden' : ''}`} role="banner">
        <div className="appiex-bar relative">
          {/* Left: Transparent "Towfiqul Rafsan." Wordmark vertically centered with nav pill */}
          <button
            ref={brandRef}
            onClick={() => {
              onNavigate('home')
              setMobileOpen(false)
            }}
            aria-label="Towfiqul Rafsan — Home"
            className="pointer-events-auto h-[42px] px-1 inline-flex items-center cursor-pointer bg-transparent border-0 shadow-none shrink-0 whitespace-nowrap"
          >
            <span className="inline-flex items-baseline">
              <span
                className={`font-display font-bold text-[18px] sm:text-[20px] tracking-[-0.035em] leading-none transition-colors duration-250 ${
                  overDark ? 'text-white' : 'text-[#000000]'
                }`}
              >
                Towfiqul Rafsan
              </span>
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#9333ea] ml-[3px] inline-block shrink-0"
                aria-hidden="true"
              />
            </span>
          </button>

          {/* Center (Desktop): Transparent Frosted Capsule */}
          <nav
            aria-label="Primary"
            className={`hidden lg:inline-flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 h-[42px] p-1 rounded-full items-center gap-1 transition-all duration-300 ${
              overDark ? 'appiex-glass-capsule-dark' : 'appiex-glass-capsule-light'
            }`}
          >
            {navItems.map((item) => {
              const active = isNavActive(item.id)
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`cursor-pointer px-4 h-[34px] rounded-full text-[13.5px] font-medium transition-all duration-300 inline-flex items-center whitespace-nowrap ${
                    active
                      ? 'appiex-active-tab font-semibold'
                      : overDark
                        ? 'text-white/95 hover:text-white hover:bg-white/12'
                        : 'text-[#000000] hover:text-[#000000] hover:bg-black/6'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </nav>

          {/* Right Group: GitHub Link CTA with bouncy droplet animation */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onSearch()
              }}
              onPointerEnter={onSearchHint}
              onFocus={onSearchHint}
              aria-label={locale === 'fr' ? 'Rechercher' : 'Search'}
              aria-keyshortcuts="/ Control+K"
              title={locale === 'fr' ? 'Rechercher ( / )' : 'Search ( / )'}
              className={`nav-search cursor-pointer transition-colors duration-300 ${
                overDark ? 'appiex-glass-capsule-dark text-white' : 'appiex-glass-capsule-light text-[#000000]'
              }`}
            >
              <Search className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              <span className="hidden xl:inline">{locale === 'fr' ? 'Rechercher' : 'Search'}</span>
            </button>
            {backLabel && (
              <button
                onClick={() => {
                  setMobileOpen(false)
                  onBack?.()
                }}
                aria-label={backLabel}
                className={`pointer-events-auto h-[38px] px-3 sm:px-4 rounded-full transition-colors duration-300 ${
                  overDark ? 'bg-white text-black' : 'bg-black text-white'
                } inline-flex items-center gap-2 text-[13px] font-semibold cursor-pointer whitespace-nowrap group`}
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span className="max-[379px]:hidden">{backLabel}</span>
              </button>
            )}
            <a
              href="https://github.com/001rafsan"
              target="_blank"
              rel="noreferrer"
              className={`pointer-events-auto appiex-cta-btn h-[38px] px-4 sm:px-5 rounded-full items-center ${backLabel ? 'hidden sm:inline-flex' : 'inline-flex max-[379px]:hidden'} text-[13px] font-semibold cursor-pointer whitespace-nowrap`}
            >
              GitHub
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className={`lg:hidden appiex-glass h-[38px] px-3 rounded-full inline-flex items-center cursor-pointer ${
                overDark ? 'text-white' : 'text-[#000000]'
              }`}
              aria-expanded={mobileOpen}
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/55 backdrop-blur-sm flex items-start justify-center pt-20 px-4">
          <div className="w-full max-w-sm bg-[#090412] text-white rounded-3xl p-5 border border-[#c084fc]/20 shadow-2xl">
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => {
                const active = isNavActive(item.id)
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id)
                      setMobileOpen(false)
                    }}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-[15px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'appiex-active-tab'
                        : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-white/60 font-mono-label">
                Language
              </span>
              <div className="flex gap-1.5">
                {(['en', 'fr'] as Locale[]).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLocale(l)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium uppercase cursor-pointer ${
                      locale === l ? 'bg-[#9333ea] text-white' : 'bg-white/10 text-white'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
