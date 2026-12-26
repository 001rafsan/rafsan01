import type Lenis from 'lenis'

/**
 * One shared scroll engine for the whole site.
 * Every scroll-linked effect subscribes here, so there is a single rAF loop that
 * sleeps as soon as the page is still, instead of one loop / listener per component.
 */
export interface ScrollFrame {
  y: number
  /** px scrolled since the previous frame */
  dy: number
  /** smoothed velocity in px per 60Hz frame */
  v: number
  vh: number
  vw: number
}

type Subscriber = (f: ScrollFrame) => void

const subs = new Set<Subscriber>()
const frame: ScrollFrame = { y: 0, dy: 0, v: 0, vh: 1, vw: 1 }
let raf = 0
let last = 0
let still = 0
let bound = false

const run = (now: number) => {
  const dt = Math.min(64, Math.max(1, now - last))
  last = now
  const y = window.scrollY
  frame.dy = y - frame.y
  frame.y = y
  const instant = (frame.dy / dt) * 16.67
  frame.v += (instant - frame.v) * (1 - Math.pow(0.001, dt / 260))
  if (Math.abs(frame.v) < 0.05) frame.v = 0
  subs.forEach((s) => s(frame))
  still = frame.dy === 0 && frame.v === 0 ? still + 1 : 0
  raf = still > 4 ? 0 : requestAnimationFrame(run)
}

export const wakeScroll = () => {
  still = 0
  if (raf) return
  last = performance.now() - 16
  raf = requestAnimationFrame(run)
}

const measure = () => {
  frame.vh = window.innerHeight
  frame.vw = document.documentElement.clientWidth
  wakeScroll()
}

export const onScrollFrame = (cb: Subscriber) => {
  if (!bound) {
    bound = true
    window.addEventListener('scroll', wakeScroll, { passive: true })
    window.addEventListener('resize', measure, { passive: true })
  }
  subs.add(cb)
  measure()
  return () => {
    subs.delete(cb)
  }
}

let lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  lenis = l
}
export const getLenis = () => lenis

/** Jump without any glide (used when a page is swapped under a transition) */
export const jumpTo = (y: number) => {
  window.scrollTo(0, y)
  lenis?.resize()
  lenis?.scrollTo(y, { immediate: true, force: true })
  frame.y = window.scrollY
  frame.v = 0
  wakeScroll()
}
export const jumpToTop = () => jumpTo(0)

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
