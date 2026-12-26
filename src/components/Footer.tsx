import React, { useEffect, useRef } from 'react'
import { onScrollFrame } from '../lib/scroll'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { SiteContent } from '../data/content'
import { RouteId } from './Navbar'

interface FooterProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
  footerRef: React.RefObject<HTMLElement | null>
}

// 17-step Electric-Purple color LUT: #f9f9f9 -> #6d28d9 -> #a855f7 -> #e9d5ff
const COLOR_LUT = [
  '#f9f9f9',
  '#f3ecff',
  '#eadcff',
  '#dfcaff',
  '#d3b4fe',
  '#c59afc',
  '#b67ff9',
  '#a855f7',
  '#9c44f2',
  '#9333ea',
  '#872ae0',
  '#7c3aed',
  '#9333ea',
  '#a855f7',
  '#c084fc',
  '#d8b4fe',
  '#e9d5ff',
]

interface DotParticle {
  ox: number
  oy: number
  x: number
  y: number
  vx: number
  vy: number
}

/**
 * Exact spring + swirl + wake physics dot-matrix wordmark spelling "rafsan"
 * Matches atlasuiuxdesign.com's interactive mouse dispersion & emerald-to-lime LUT
 */
const DotMatrixWordmark: React.FC<{ hostRef: React.RefObject<HTMLElement | null> }> = ({
  hostRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let onScreen = false
    // Sleeps when off screen or when every dot is back at rest
    const wake = () => {
      if (onScreen && !animId) animId = requestAnimationFrame(render)
    }
    let dots: DotParticle[] = []
    let width = 0
    let height = 0

    const pointer = { x: -9999, y: -9999, px: -9999, py: -9999, vx: 0, vy: 0, active: false }

    const buildDots = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = Math.max(160, Math.min(350, Math.round(width * 0.255)))

      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = width
      off.height = height
      const octx = off.getContext('2d')
      if (!octx) return

      const fontSize = Math.round(width * 0.278)
      octx.fillStyle = '#ffffff'
      octx.font = `700 ${fontSize}px "Plus Jakarta Sans", system-ui, sans-serif`
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.fillText('rafsan', width / 2, height * 0.56)

      const img = octx.getImageData(0, 0, width, height).data
      const gap = width < 640 ? 5 : 7
      dots = []

      for (let y = gap / 2; y < height; y += gap) {
        for (let x = gap / 2; x < width; x += gap) {
          const idx = (Math.floor(y) * width + Math.floor(x)) * 4 + 3
          if (img[idx] > 115) {
            dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 })
          }
        }
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const nx = e.clientX - rect.left
      const ny = e.clientY - rect.top
      if (pointer.active) {
        pointer.vx = Math.max(-28, Math.min(28, nx - pointer.x))
        pointer.vy = Math.max(-28, Math.min(28, ny - pointer.y))
      }
      pointer.px = pointer.x
      pointer.py = pointer.y
      pointer.x = nx
      pointer.y = ny
      pointer.active = true
      wake()
    }

    const onPointerLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
      pointer.vx = 0
      pointer.vy = 0
    }

    const host = hostRef.current || canvas
    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerleave', onPointerLeave)

    const radius = 140
    const radiusSq = radius * radius
    const spring = 0.07
    const damping = 0.78

    const render = () => {
      animId = 0
      let moving = pointer.active
      const resting = new Path2D()
      ctx.clearRect(0, 0, width, height)
      const baseR = width < 640 ? 1.95 : 2.95

      pointer.vx *= 0.86
      pointer.vy *= 0.86

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i]

        if (pointer.active) {
          const dx = d.x - pointer.x
          const dy = d.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const falloff = 1 - dist / radius
            const f2 = falloff * falloff
            const nx = dx / dist
            const ny = dy / dist
            // Outward push + tangential swirl + mouse wake
            d.vx += nx * f2 * 6.5 - ny * f2 * 2.2 + pointer.vx * f2 * 0.32
            d.vy += ny * f2 * 6.5 + nx * f2 * 2.2 + pointer.vy * f2 * 0.32
          }
        }

        // Spring return to origin
        d.vx += (d.ox - d.x) * spring
        d.vy += (d.oy - d.y) * spring
        d.vx *= damping
        d.vy *= damping
        d.x += d.vx
        d.y += d.vy

        const disp = Math.hypot(d.x - d.ox, d.y - d.oy)
        if (disp < 0.05) {
          // Batched into one fill call instead of thousands
          resting.moveTo(d.x + baseR, d.y)
          resting.arc(d.x, d.y, baseR, 0, Math.PI * 2)
          continue
        }
        moving = true
        const lutIdx = Math.min(COLOR_LUT.length - 1, Math.floor((disp / 32) * (COLOR_LUT.length - 1)))

        ctx.fillStyle = COLOR_LUT[lutIdx]
        ctx.beginPath()
        ctx.arc(d.x, d.y, baseR + Math.min(0.85, disp * 0.025), 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.fillStyle = COLOR_LUT[0]
      ctx.fill(resting)
      if (moving) wake()
    }

    const rebuild = () => {
      buildDots()
      wake()
    }
    buildDots()
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting
      wake()
    })
    io.observe(canvas)

    const onResize = rebuild
    window.addEventListener('resize', onResize)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(rebuild)
    }

    return () => {
      io.disconnect()
      onScreen = false
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [hostRef])

  return (
    <div className="w-full pt-8 overflow-hidden select-none">
      <canvas ref={canvasRef} className="block w-full" aria-label="rafsan" />
    </div>
  )
}

export const Footer: React.FC<FooterProps> = ({ content, onNavigate, footerRef }) => {
  const innerRef = useRef<HTMLDivElement>(null)

  // Exact scroll curtain parallax matching atlasuiuxdesign.com FooterReveal
  useEffect(() => {
    return onScrollFrame(() => {
      const ft = footerRef.current
      const inner = innerRef.current
      if (ft && inner) {
        const rect = ft.getBoundingClientRect()
        const vh = window.innerHeight
        if (rect.top > vh * 1.2) return
        const h = ft.offsetHeight || 1
        // p goes from 0 (footer just entering bottom of screen) to 1 (footer fully visible)
        const p = Math.min(1, Math.max(0, (vh - rect.top) / Math.min(vh, h)))
        const factor = window.innerWidth < 640 ? 0.25 : 0.42
        const shift = -factor * inner.offsetHeight * (1 - p)
        inner.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`
      }
    })
  }, [footerRef])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      ref={footerRef}
      className="relative z-0 bg-footer-grid text-[#f9f9f9] pt-28 md:pt-32 pb-6 overflow-hidden min-h-[calc(max(560px,100svh)+32px)] flex flex-col justify-between"
    >
      <div ref={innerRef} className="will-change-transform flex-1 flex flex-col justify-between">
        <div className="max-w-[1280px] w-full mx-auto px-6 md:px-10">
          {/* 4-Column Footer Grid (no BrandMark icon, normal Plus Jakarta Sans font) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10 font-sans">
            {/* Col 1: Brand (icon deleted per user request) */}
            <div className="lg:col-span-4">
              <button
                onClick={() => onNavigate('home')}
                className="cursor-pointer mb-4 inline-flex items-baseline gap-0.5 text-left"
              >
                <span className="font-display font-bold text-[26px] tracking-[-0.04em] text-white">
                  rafsan
                </span>
                <span className="w-2 h-2 rounded-full bg-[#9333ea] inline-block" aria-hidden="true" />
              </button>
              <p className="font-sans text-[13px] font-medium tracking-[0.06em] uppercase text-white/90">
                {content.footer.tagline}
              </p>
              <p className="font-sans text-[12.5px] text-white/60 mt-2.5">
                {content.footer.copyright}
              </p>
            </div>

            {/* Col 2: Studio */}
            <div className="lg:col-span-2">
              <p className="font-sans text-[12px] font-semibold tracking-[0.1em] uppercase text-white/55 mb-5">
                {content.footer.studio}
              </p>
              <ul className="space-y-3 text-[15px] text-[#e5e5e5]">
                <li>
                  <button
                    onClick={() => onNavigate('work')}
                    className="hover:text-[#c084fc] transition-colors cursor-pointer"
                  >
                    {content.nav.work}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate('services')}
                    className="hover:text-[#c084fc] transition-colors cursor-pointer"
                  >
                    {content.nav.services}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate('about')}
                    className="hover:text-[#c084fc] transition-colors cursor-pointer"
                  >
                    {content.nav.about}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="hover:text-[#c084fc] transition-colors cursor-pointer"
                  >
                    {content.nav.contact}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate('home', 'faq')}
                    className="hover:text-[#c084fc] transition-colors cursor-pointer"
                  >
                    {content.footer.insights}
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3: Connect */}
            <div className="lg:col-span-3">
              <p className="font-mono-label text-[11.5px] tracking-[0.15em] uppercase text-[#f9f9f9]/60 mb-5">
                {content.footer.connect}
              </p>
              <ul className="space-y-3 text-[15px] text-[#e5e5e5]">
                {[
                  { name: 'Instagram', href: 'https://instagram.com' },
                  { name: 'LinkedIn', href: 'https://linkedin.com' },
                  { name: 'Behance', href: 'https://behance.net' },
                  { name: 'Dribbble', href: 'https://dribbble.com' },
                  { name: 'Facebook', href: 'https://facebook.com' },
                  { name: 'X', href: 'https://x.com' },
                ].map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#c084fc] transition-colors group"
                    >
                      <span>{s.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#8a8d8b] group-hover:text-[#c084fc] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 4: Contact (User's exact email & phone) */}
            <div className="lg:col-span-3">
              <p className="font-mono-label text-[11.5px] tracking-[0.15em] uppercase text-[#f9f9f9]/60 mb-5">
                {content.footer.contact}
              </p>
              <div className="space-y-2.5 text-[15px] text-[#f9f9f9]">
                <a
                  href="mailto:towfiqul30@gmail.com"
                  className="block hover:text-[#c084fc] transition-colors"
                >
                  towfiqul30@gmail.com
                </a>
                <a
                  href="tel:+8801755024449"
                  className="block hover:text-[#c084fc] transition-colors"
                >
                  01755024449
                </a>
              </div>

              <div className="mt-6">
                <a
                  href="https://github.com/001rafsan"
                  target="_blank"
                  rel="noreferrer"
                  className="lime-cta-group cursor-pointer"
                >
                  <span className="lime-cta-pill px-5 h-[44px] inline-flex items-center text-[14px]">
                    GitHub Link
                  </span>
                  <span className="lime-cta-circle w-[44px] h-[44px]">
                    <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Legal + Back to Top */}
          <div className="py-6 flex flex-wrap items-center justify-between gap-4 font-mono-label text-[11.5px] tracking-[0.14em] uppercase text-[#f9f9f9]/60">
            <div className="flex items-center gap-6">
              <button
                onClick={() => onNavigate('contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {content.footer.privacy}
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {content.footer.terms}
              </button>
            </div>

            <button
              onClick={scrollToTop}
              className="hover:text-[#c084fc] transition-colors cursor-pointer"
            >
              {content.footer.backToTop}
            </button>
          </div>
        </div>

        {/* Giant Spring-Dispersing Dot-Matrix "rafsan" Canvas Wordmark */}
        <DotMatrixWordmark hostRef={footerRef} />
      </div>
    </footer>
  )
}
