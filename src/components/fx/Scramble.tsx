import React, { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/scroll'

const GLYPHS = 'ABCDEFGHKMNPRSTUVXYZ0123456789#%&*+=<>?/_'
const NOISE = 5

/** Text types itself in behind a few random characters, every time it comes into view. */
export const Scramble: React.FC<{ children: string; className?: string; duration?: number }> = ({
  children: text,
  className = '',
  duration = 650,
}) => {
  const box = useRef<HTMLParagraphElement>(null)
  const live = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = box.current
    const out = live.current
    if (!el || !out || prefersReducedMotion()) return
    let raf = 0
    out.textContent = ''
    const run = () => {
      const start = performance.now()
      let shown = 0
      const tick = (now: number) => {
        const k = Math.min(1, (now - start) / duration)
        // ~30 changes a second reads as flicker, more is a blur
        if (now - shown > 32 || k === 1) {
          shown = now
          const n = Math.floor(k * (text.length + NOISE))
          let s = text.slice(0, Math.max(0, n - NOISE))
          for (let i = s.length; i < Math.min(n, text.length); i++)
            s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          out.textContent = k === 1 ? text : s
        }
        raf = k < 1 ? requestAnimationFrame(tick) : 0
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) run()
      else {
        cancelAnimationFrame(raf)
        out.textContent = ''
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
      out.textContent = text
    }
  }, [text, duration])

  return (
    <p ref={box} className={`relative ${className}`}>
      {/* Keeps the space and is what screen readers get */}
      <span className="opacity-0">{text}</span>
      <span ref={live} className="absolute inset-0" aria-hidden="true">
        {text}
      </span>
    </p>
  )
}
