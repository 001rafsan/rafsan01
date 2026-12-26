import React, { useEffect, useRef } from 'react'
import { BOW, newBend, stepBend, stepSpeed, TILT } from '../../lib/cardBend'
import { clamp, onScrollFrame, prefersReducedMotion, wakeScroll } from '../../lib/scroll'

interface WarpProps {
  children: React.ReactNode
  className?: string
  /** 0 = off, 1 = full project-card bend */
  strength?: number
}

const DEPTH = 1200
const DEG = 180 / Math.PI

/**
 * CSS version of the project-card scroll motion (see lib/cardBend.ts): the card arrives set
 * back in depth and settles, and leans with scroll speed. Vanishing point is the middle of
 * the screen, so left and right cards mirror each other. Transform-only; far cards are skipped.
 */
export const Warp: React.FC<WarpProps> = ({ children, className = '', strength = 1 }) => {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const o = outer.current
    const n = inner.current
    if (!o || !n || prefersReducedMotion()) return
    const k = strength * (window.matchMedia('(max-width: 767px)').matches ? 0.7 : 1)
    const bend = newBend()
    let near = false
    let speed = 0
    let last = performance.now()
    let lastY = -1
    let prev = ''

    const io = new IntersectionObserver(
      ([e]) => {
        near = e.isIntersecting
        wakeScroll()
      },
      { rootMargin: '25% 0px 25% 0px' }
    )
    io.observe(o)

    const off = onScrollFrame(({ y, dy, v, vh, vw }) => {
      const now = performance.now()
      const dt = Math.min(50, Math.max(1, now - last))
      last = now
      const placed = lastY < 0 || (y !== lastY && dy === 0)
      lastY = y
      if (!near && !placed) return
      const r = o.getBoundingClientRect()
      stepBend(bend, r.top, r.bottom, vh, dt, placed)
      speed = placed ? 0 : stepSpeed(speed, v, vh, dt)

      const mid = (r.top + r.height / 2) / vh - 0.5
      const bow = Math.abs(speed) * BOW * k
      const depth = bend.arrive * k
      // Arrival: whole card back, leading edge and outer side further. Speed: bow outwards.
      const z = (-depth * 0.8 + bow * mid * mid) * DEPTH
      const lean = bend.from * depth * TILT * bend.tilt * 0.5 * (DEPTH / Math.max(1, r.height))
      const rx = Math.atan(lean + (2 * bow * mid * DEPTH) / vh) * DEG
      const side = clamp((r.left + r.width / 2 - vw / 2) / (vw / 4), -1, 1)
      const ry = side * depth * 45

      const next =
        depth === 0 && speed === 0
          ? 'none'
          : `perspective(${DEPTH}px) translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`
      if (next !== prev) {
        prev = next
        n.style.transformOrigin = `${(vw / 2 - r.left).toFixed(0)}px 50%`
        n.style.transform = next
      }
      if (bend.inside && (bend.arrive || speed)) wakeScroll()
    })
    return () => {
      off()
      io.disconnect()
    }
  }, [strength])

  return (
    <div ref={outer} className={className}>
      <div ref={inner} className="will-change-transform h-full">
        {children}
      </div>
    </div>
  )
}

/** Simple rise-and-fade for rows, cards and paragraphs (runs once, compositor only). */
export const Rise: React.FC<{
  children: React.ReactNode
  className?: string
  delay?: number
}> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        el.classList.add('rise-in')
        io.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`rise ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}
