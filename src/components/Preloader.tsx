import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { clamp, getLenis, prefersReducedMotion } from '../lib/scroll'

/**
 * Opening animation.
 * 1. A bar fills while the counter runs 000 -> 100
 * 2. The bar bends at its joints and folds up into an "R"
 * 3. That R flies into its own place in "Towfiqul Rafsan."
 * 4. The remaining letters fill from bottom to top, then the screen lifts away
 */
const FILL = 850
const FOLD = 780
const PLACE = 480
const LIQUID = 850
const T_FOLD = FILL + 60
const T_PLACE = T_FOLD + FOLD + 60
const T_LIQUID = T_PLACE + PLACE * 0.55
const T_EXIT = T_LIQUID + LIQUID
const EXIT = 720

const outCubic = (t: number) => 1 - Math.pow(1 - t, 3)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const outBack = (t: number) => 1 + 2.1 * Math.pow(t - 1, 3) + 1.1 * Math.pow(t - 1, 2)

// The R as ONE continuous line (cap height = 100): stem, top, bowl, waist, leg
const LINKS: { len: number; dir: number }[] = (() => {
  const pts: [number, number][] = [
    [8, 100],
    [8, 8],
    [36, 8],
  ]
  for (let i = 1; i <= 10; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / 10
    pts.push([36 + Math.cos(a) * 25, 33 + Math.sin(a) * 25])
  }
  pts.push([28, 58], [60, 100])
  return pts.slice(1).map(([x, y], i) => {
    const [px, py] = pts[i]
    return { len: Math.hypot(x - px, y - py), dir: Math.atan2(y - py, x - px) }
  })
})()
// Unwrap so each joint turns the short way from the straight bar
for (let i = 1; i < LINKS.length; i++) {
  while (LINKS[i].dir - LINKS[i - 1].dir > Math.PI) LINKS[i].dir -= Math.PI * 2
  while (LINKS[i].dir - LINKS[i - 1].dir < -Math.PI) LINKS[i].dir += Math.PI * 2
}
const TOTAL = LINKS.reduce((n, l) => n + l.len, 0)

/** Chain at fold amount f, centred on its own bounding box */
const chain = (f: number) => {
  let x = 0
  let y = 0
  const pts: [number, number][] = [[0, 0]]
  LINKS.forEach((l, i) => {
    const local = clamp(f * 1.35 - (i / LINKS.length) * 0.35)
    const a = l.dir * outBack(inOut(local))
    x += Math.cos(a) * l.len
    y += Math.sin(a) * l.len
    pts.push([x, y])
  })
  const xs = pts.map((p) => p[0])
  const ys = pts.map((p) => p[1])
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2
  const cy = (Math.min(...ys) + Math.max(...ys)) / 2
  return pts.map(([a, b]) => `${(a - cx).toFixed(2)} ${(b - cy).toFixed(2)}`).join(' L ')
}

const Dot: React.FC<{ className: string }> = ({ className }) => (
  <span
    className={`inline-block rounded-full ml-[0.06em] ${className}`}
    style={{ width: '0.18em', height: '0.18em' }}
    aria-hidden="true"
  />
)

export const Preloader: React.FC = () => {
  const [done, setDone] = useState(prefersReducedMotion)
  const root = useRef<HTMLDivElement>(null)
  const trackPath = useRef<SVGPathElement>(null)
  const barPath = useRef<SVGPathElement>(null)
  const group = useRef<SVGGElement>(null)
  const ghostText = useRef<HTMLSpanElement>(null)
  const fillText = useRef<HTMLSpanElement>(null)
  const slotR = useRef<HTMLSpanElement>(null)
  const solidR = useRef<HTMLSpanElement>(null)
  const countNum = useRef<HTMLSpanElement>(null)
  const counter = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (done) return
    const flat = `M ${chain(0)}`
    trackPath.current?.setAttribute('d', flat)
    barPath.current?.setAttribute('d', flat)
  }, [done])

  useEffect(() => {
    if (done) return
    let raf = 0
    let last = 0
    let t = 0
    let exiting = false

    const tick = (now: number) => {
      // Clock advances at most ~2 frames per tick, so a busy moment pauses the
      // animation instead of skipping part of it
      t += last ? Math.min(34, now - last) : 0
      last = now
      const vw = window.innerWidth
      const vh = window.innerHeight

      const fill = outCubic(clamp(t / FILL))
      const fold = clamp((t - T_FOLD) / FOLD)
      const place = inOut(clamp((t - T_PLACE) / PLACE))
      const liquid = outCubic(clamp((t - T_LIQUID) / LIQUID))

      // Bar / R
      const bar = barPath.current
      if (bar) {
        if (fold > 0 && place < 1) bar.setAttribute('d', `M ${chain(fold)}`)
        bar.style.strokeDasharray = fold > 0 ? 'none' : `${TOTAL * fill} ${TOTAL * 2}`
      }
      if (trackPath.current) trackPath.current.style.opacity = fold > 0 ? '0' : '0.22'

      // Fly from the centre into the R of the wordmark
      const slot = slotR.current
      if (group.current && slot) {
        const r = slot.getBoundingClientRect()
        const font = parseFloat(getComputedStyle(slot).fontSize)
        const cap = font * 0.71
        const s0 = Math.min(1.5, (vw * 0.62) / TOTAL)
        const s1 = cap / 100
        const tx = r.left + r.width / 2
        // Baseline sits ~0.355em below the centre of a line-height:1 box
        const ty = r.top + r.height / 2 + font * 0.005
        const x = vw / 2 + (tx - vw / 2) * place
        const y = vh / 2 + (ty - vh / 2) * place
        group.current.setAttribute('transform', `translate(${x} ${y}) scale(${s0 + (s1 - s0) * place})`)
        const swap = clamp((t - T_PLACE - PLACE * 0.82) / (PLACE * 0.3))
        group.current.style.opacity = String(1 - swap)
        if (solidR.current) solidR.current.style.opacity = String(swap)
      }

      // Rest of the name: ghost appears, then fills like liquid
      if (ghostText.current) ghostText.current.style.opacity = String(clamp((t - T_PLACE - 120) / 320))
      if (fillText.current) fillText.current.style.clipPath = `inset(${((1 - liquid) * 124).toFixed(2)}% -4% -24% -4%)`

      // Centered percentage counter (matching 47 % style)
      const value = Math.round(fill * 100)
      if (countNum.current) countNum.current.textContent = String(value)
      if (counter.current) counter.current.style.opacity = String(1 - clamp((t - T_PLACE) / 260))

      if (t > T_EXIT && !exiting) {
        exiting = true
        const a = root.current?.animate(
          [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,-100%,0)' }],
          { duration: EXIT, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' }
        )
        if (a) a.onfinish = () => setDone(true)
        return
      }
      raf = requestAnimationFrame(tick)
    }

    getLenis()?.stop()
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      getLenis()?.start()
    }
  }, [done])

  if (done) return null

  const word = 'px-6 inline-flex items-baseline'

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden select-none"
      data-curtain="true"
      style={{ background: 'linear-gradient(135deg, #4c1d95 0%, #6d28d9 52%, #7c3aed 100%)' }}
      role="status"
      aria-label="Loading Towfiqul Rafsan"
    >
      <div
        className="relative font-display font-bold text-[clamp(32px,6.2vw,72px)] tracking-[-0.04em] leading-none whitespace-nowrap"
        aria-hidden="true"
      >
        <span ref={ghostText} className={`${word} text-white/25`} style={{ opacity: 0 }}>
          Towfiqul&nbsp;<span ref={slotR} className="opacity-0">R</span>afsan
          <Dot className="bg-white/25" />
        </span>
        <span
          ref={fillText}
          className={`${word} absolute inset-0 text-white`}
          style={{ clipPath: 'inset(124% 0 0 0)' }}
        >
          Towfiqul&nbsp;<span className="opacity-0">R</span>afsan
          <Dot className="bg-white" />
        </span>
        <span className={`${word} absolute inset-0 text-transparent`}>
          Towfiqul&nbsp;
          <span ref={solidR} className="text-white" style={{ opacity: 0 }}>
            R
          </span>
        </span>
      </div>

      <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
        <g ref={group} style={{ opacity: 0 }} fill="none" stroke="#fff" strokeWidth="16" strokeLinejoin="miter">
          <path ref={trackPath} style={{ opacity: 0.22 }} />
          <path ref={barPath} />
        </g>
      </svg>

      <div
        ref={counter}
        className="absolute left-1/2 -translate-x-1/2 bottom-7 md:bottom-10 inline-flex items-baseline gap-1 font-display font-light text-white text-[36px] md:text-[46px] leading-none tracking-[-0.02em] tabular-nums"
        aria-hidden="true"
      >
        <span ref={countNum}>0</span>
        <span className="text-[18px] md:text-[22px] font-light text-white/85">%</span>
      </div>
    </div>
  )
}
