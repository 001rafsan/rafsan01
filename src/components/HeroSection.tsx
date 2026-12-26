import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HERO_CARDS, SiteContent } from '../data/content'
import { TypewriterWord } from './TypewriterWord'
import { RouteId } from './Navbar'

interface HeroSectionProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
}

// Smooth height curve from center (t=0 -> 1.0) to edge (t=1 -> 0.60) matching atlasuiuxdesign.com
const CURVE_SAMPLES = [1.41, 1.32, 1.19, 1.06, 0.96, 0.90, 0.86, 0.84, 0.83]

function sampleHeightScale(normDist: number): number {
  const t = Math.min(1, Math.max(0, normDist)) * (CURVE_SAMPLES.length - 1)
  const idx = Math.floor(t)
  const frac = t - idx
  const a = CURVE_SAMPLES[idx]
  const b = CURVE_SAMPLES[Math.min(CURVE_SAMPLES.length - 1, idx + 1)]
  return (a + (b - a) * frac) / 1.41
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content, onNavigate }) => {
  const stripRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const imgRefs = useRef<(HTMLImageElement | null)[]>([])

  // Continuous horizontal gliding marquee + scroll velocity coupling + hover 0.2x slowdown + dynamic center height curve
  useEffect(() => {
    const container = stripRef.current
    if (!container) return

    const total = HERO_CARDS.length
    let offset = 0 // in card units
    let hoverFactor = 1
    let targetHover = 1
    let scrollBoost = 0
    let lastScrollY = window.scrollY
    let lastTime = performance.now()
    let rafId = 0

    const onEnter = () => {
      targetHover = 0.2
    }
    const onLeave = () => {
      targetHover = 1
    }
    const onScroll = () => {
      const nowY = window.scrollY
      const dy = nowY - lastScrollY
      lastScrollY = nowY
      // Positive scroll pushes strip faster right-to-left; upward scroll nudges it gently left-to-right
      scrollBoost = Math.max(-2.6, Math.min(4.8, scrollBoost + dy * 0.022))
    }

    container.addEventListener('pointerenter', onEnter)
    container.addEventListener('pointerleave', onLeave)
    window.addEventListener('scroll', onScroll, { passive: true })

    let sized = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      const vw = container.clientWidth || window.innerWidth
      const isMobile = vw <= 640
      const cardW = isMobile ? vw * 0.52 : Math.min(248, Math.max(178, (vw - 88) / 5.4))
      const gap = 11
      const pitch = cardW + gap
      const baseH = cardW * 1.38

      // Smoothly lerp hover slowdown and decay scroll boost
      hoverFactor += (targetHover - hoverFactor) * 0.1
      scrollBoost *= Math.pow(0.08, dt)

      // 1 card every 2.8s desktop (3.6s mobile)
      const baseSpeed = isMobile ? 1 / 3.6 : 1 / 2.8
      offset = (offset + (baseSpeed * hoverFactor + scrollBoost * 0.45) * dt) % total
      if (offset < 0) offset += total

      const resized = sized !== vw
      sized = vw

      const halfSpan = total / 2
      const halfView = vw / 2

      for (let i = 0; i < total; i++) {
        const el = cardRefs.current[i]
        const img = imgRefs.current[i]
        if (!el || !img) continue

        // Wrapped signed slot distance from center [-total/2, +total/2]
        let slot = i - offset
        while (slot < -halfSpan) slot += total
        while (slot >= halfSpan) slot -= total

        const xPx = slot * pitch
        const normDist = Math.abs(xPx) / Math.max(halfView * 0.95, cardW * 2.4)
        const sY = sampleHeightScale(normDist)
        const invY = 1 / sY

        if (resized) {
          el.style.width = `${cardW}px`
          el.style.height = `${baseH}px`
        }
        el.style.transform = `translate3d(${xPx.toFixed(2)}px, 0, 0) scaleY(${sY.toFixed(4)})`
        el.style.zIndex = String(Math.round((1 - Math.min(1, normDist)) * 20))
        img.style.transform = `scaleY(${invY.toFixed(4)})`
      }

      rafId = requestAnimationFrame(tick)
    }

    // Only animate while the strip is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(rafId)
      lastTime = performance.now()
      rafId = e.isIntersecting ? requestAnimationFrame(tick) : 0
    })
    io.observe(container)

    return () => {
      io.disconnect()
      cancelAnimationFrame(rafId)
      container.removeEventListener('pointerenter', onEnter)
      container.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section className="pt-[88px] md:pt-[98px] pb-2">
      {/* Headline — Kept cleanly on ONE single line (From Idea to Website.) */}
      <div className="max-w-[1280px] mx-auto px-5 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[#000000] tracking-[-0.035em] leading-[1.06] sm:whitespace-nowrap"
          style={{ fontSize: 'clamp(30px, 4.7vw, 72px)' }}
        >
          <span className="font-bold">{content.hero.prefix}</span>{' '}
          <span className="font-light">{content.hero.to}</span>{' '}
          <span className="font-bold">
            <TypewriterWord words={content.hero.words} theme="light" />
          </span>
        </motion.h1>
      </div>

      {/* Continuous Horizontal Sliding & Height-Curved Showcase Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        ref={stripRef}
        className="mt-5 md:mt-7 relative w-full h-[300px] sm:h-[345px] md:h-[368px] overflow-hidden hero-strip-mask select-none cursor-grab active:cursor-grabbing"
      >
        <div className="absolute inset-0 flex items-center justify-center">
          {HERO_CARDS.map((src, i) => (
            <div
              key={src}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="absolute overflow-hidden bg-white shadow-[0_14px_34px_-18px_rgba(28,28,28,0.28)] will-change-transform"
            >
              <img
                ref={(el) => {
                  imgRefs.current[i] = el
                }}
                src={src}
                alt={`Rafsan Studio product showcase ${i + 1}`}
                className="w-full h-full object-cover will-change-transform"
                draggable={false}
                loading="eager"
              />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Subtitle + CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[610px] mx-auto px-5 text-center mt-8 md:mt-10"
      >
        <p className="text-[15.5px] md:text-[16.5px] leading-[1.68] text-[#000000] font-normal">
          {content.hero.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-5">
          <a
            href="https://github.com/001rafsan"
            target="_blank"
            rel="noreferrer"
            className="lime-cta-group cursor-pointer"
          >
            <span className="lime-cta-pill px-7 h-[52px] inline-flex items-center text-[15px]">
              GitHub Link
            </span>
            <span className="lime-cta-circle w-[52px] h-[52px]">
              <ArrowRight className="w-[18px] h-[18px] stroke-[2.2]" />
            </span>
          </a>

          <button
            onClick={() => onNavigate('work')}
            className="font-ui inline-flex items-center gap-2 text-[15px] font-medium text-[#000000] hover:text-[#7c3aed] transition-colors cursor-pointer group px-2 py-2"
          >
            <span>{content.hero.viewWork}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </motion.div>
    </section>
  )
}
