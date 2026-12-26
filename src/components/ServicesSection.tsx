import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ServiceItem, SiteContent } from '../data/content'
import { SplitReveal } from './fx/SplitReveal'
import { Rise } from './fx/Warp'
import { RouteId } from './Navbar'

interface ServicesSectionProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
  onSelectService?: (service: ServiceItem) => void
  isStandalone?: boolean
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  content,
  onNavigate,
  onSelectService,
  isStandalone = false,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)

  const mouseTarget = useRef({ x: 0, y: 0, inside: false, normX: 0 })
  const mouseCurrent = useRef({ x: 0, y: 0, dx: 0 })
  const hovering = hoveredIdx !== null
  useEffect(() => {
    if (!hovering) return
    let rafId = 0
    const tick = () => {
      const t = mouseTarget.current
      const c = mouseCurrent.current
      c.x += (t.x - c.x) * 0.2
      c.y += (t.y - c.y) * 0.2
      c.dx += (t.normX * 26 - c.dx) * 0.12
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px, 0)`
      }
      listRef.current?.style.setProperty('--pv-dx', `${c.dx.toFixed(1)}px`)
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [hovering])

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = listRef.current?.getBoundingClientRect()
    if (!rect) return
    const relX = e.clientX - rect.left
    const relY = e.clientY - rect.top
    mouseTarget.current = {
      x: relX,
      y: relY,
      inside: true,
      normX: (relX / rect.width - 0.5) * 2,
    }
  }

  const handleRowClick = (svc: ServiceItem) => {
    if (onSelectService) {
      onSelectService(svc)
    } else {
      setExpandedSlug((prev) => (prev === svc.slug ? null : svc.slug))
    }
  }

  return (
    <section
      id="services"
      className={`${isStandalone ? 'pt-32 pb-20' : 'pt-8 md:pt-12 pb-16 md:pb-24'} max-w-[1280px] mx-auto px-6 md:px-10`}
    >
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-4">
            <span>{content.services.eyebrow}</span>
          </div>
          <SplitReveal as="h2" className="font-display text-[38px] md:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
            {content.services.title
              .split('.')
              .map((part) => part.trim())
              .filter(Boolean)
              .map((part, i) => (
                <span
                  key={part}
                  className={`${i < 2 ? 'font-bold' : 'font-light'} ${i === 2 ? 'inline-block mt-1' : 'mr-3'}`}
                >
                  {part}
                  <span
                    className={`inline-block rounded-full align-baseline ml-[0.08em] ${
                      i === 2 ? 'bg-[#9333ea]' : 'bg-[#000000]'
                    }`}
                    style={{ width: '0.16em', height: '0.16em' }}
                    aria-hidden="true"
                  />
                </span>
              ))}
          </SplitReveal>
        </div>

        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-[16px] leading-[1.68] text-[#000000] max-w-[420px]">
            {content.services.subtitle}
          </p>
          {!isStandalone && (
            <button
              onClick={() => onNavigate('services')}
              className="font-ui mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-[#6d28d9] hover:text-[#4c1d95] transition-colors cursor-pointer group"
            >
              <span>{content.services.explore}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>

      {/* 6-Row Interactive Services List (5 & 8 removed) + Custom Electric-Purple "View" Cursor */}
      <div
        ref={listRef}
        className="relative border-t border-[#e1e3e1]"
        onPointerMove={handleListPointerMove}
        onPointerLeave={() => {
          setHoveredIdx(null)
          mouseTarget.current.inside = false
        }}
      >
        <div
          ref={cursorRef}
          className="hidden lg:block pointer-events-none absolute top-0 left-0 z-30 will-change-transform"
          aria-hidden="true"
        >
          <div
            className="w-12 h-12 -ml-6 -mt-6 rounded-full bg-gradient-to-br from-[#9333ea] to-[#a855f7] text-white font-display font-semibold text-[12px] flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(147,51,234,0.62)] transition-transform duration-300 ease-out"
            style={{ transform: hoveredIdx !== null ? 'scale(1)' : 'scale(0)' }}
          >
            View
          </div>
        </div>

        {content.services.items.map((svc, idx) => {
          const isHovered = hoveredIdx === idx
          const isDimmed = hoveredIdx !== null && hoveredIdx !== idx
          const isExpanded = expandedSlug === svc.slug

          return (
            <div
              key={svc.slug}
              onMouseEnter={() => setHoveredIdx(idx)}
              onClick={() => handleRowClick(svc)}
              className="relative border-b border-[#e1e3e1] py-8 md:py-10 cursor-pointer transition-colors duration-300"
            >
              <Rise className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-center relative z-10">
                <div className="md:col-span-1">
                  <span className="font-mono-label text-[13px] text-[#000000]">{svc.num}</span>
                </div>

                <div
                  className={`md:col-span-5 transition-all duration-300 ${
                    isDimmed ? 'opacity-35' : 'opacity-100'
                  } ${isHovered ? 'md:translate-x-3' : ''}`}
                >
                  <h3 className="font-display font-medium text-[28px] md:text-[42px] leading-[1.05] tracking-[-0.03em] text-[#000000]">
                    {svc.title.replace(/\.$/, '')}
                    <span
                      className="inline-block rounded-full bg-[#9333ea] align-baseline ml-[0.08em]"
                      style={{ width: '0.16em', height: '0.16em' }}
                      aria-hidden="true"
                    />
                  </h3>
                  <p className="font-ui text-[14px] text-[#262626] mt-1.5">{svc.subtitle}</p>
                </div>

                <div className="md:col-span-5 md:pl-6">
                  <p className="text-[15px] md:text-[15.5px] leading-[1.6] text-[#000000] max-w-[390px]">
                    {svc.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3.5 font-ui">
                    {svc.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#eef0ee] text-[#000000] text-[12.5px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                    {svc.highlightTag && (
                      <span className="px-3.5 py-1 rounded-full bg-[#9333ea] text-white text-[12.5px] font-semibold shadow-sm">
                        {svc.highlightTag}
                      </span>
                    )}
                  </div>
                </div>

                <div className="md:col-span-1 flex md:justify-end">
                  <span
                    className={`w-14 h-14 md:w-16 md:h-16 rounded-full border inline-flex items-center justify-center transition-all duration-300 ${
                      isHovered
                        ? 'bg-[#000000] border-[#000000] text-white'
                        : 'bg-transparent border-[#d8dad6] text-[#000000]'
                    }`}
                  >
                    <ArrowRight
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isHovered ? '-rotate-45' : ''
                      }`}
                    />
                  </span>
                </div>
              </Rise>

              {/* Original Tilted Service Preview Image Rising Out of Bottom Hairline */}
              <div className="hidden lg:block svc-pv-slot" aria-hidden="true">
                <div
                  className="svc-pv-card"
                  style={{
                    transform: isHovered
                      ? 'translate3d(var(--pv-dx, 0px), 6px, 0) rotate(-3deg)'
                      : `translate3d(0px, 134px, 0) rotate(-6deg)`,
                    opacity: isHovered ? 1 : 0,
                  }}
                >
                  <img
                    src={svc.preview}
                    alt={svc.title}
                    className="w-full h-full object-cover"
                    style={{ filter: 'hue-rotate(196deg) saturate(1.22)' }}
                    loading="lazy"
                  />
                </div>
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pt-6 md:pl-[8.33%] flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-ui">
                      <div className="flex flex-wrap gap-3">
                        {svc.deliverables.map((d) => (
                          <span
                            key={d}
                            className="inline-flex items-center gap-2 text-[13.5px] text-[#6d28d9] bg-[#f3e8ff] px-3.5 py-1.5 rounded-xl font-medium"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                            {d}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onNavigate('contact', 'contact-options')
                        }}
                        className="text-[13.5px] font-semibold text-[#000000] underline underline-offset-4 hover:text-[#7c3aed] cursor-pointer shrink-0"
                      >
                        {content.nav.bookCall} →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      {/* What We Build Row */}
      <div className="mt-10 flex flex-wrap items-center gap-3 md:gap-4 font-ui">
        <span className="font-mono-label text-[11.5px] tracking-[0.14em] uppercase text-[#000000] mr-2">
          {content.services.whatWeBuild}
        </span>
        {content.services.buildTypes.map((type) => (
          <span
            key={type}
            className="px-4 py-2 rounded-full bg-white border border-[#e1e3e1] text-[13.5px] font-medium text-[#000000] shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
          >
            {type}
          </span>
        ))}
      </div>
    </section>
  )
}
