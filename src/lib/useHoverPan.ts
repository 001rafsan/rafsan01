import { useEffect, useRef } from 'react'
import { clamp, prefersReducedMotion, wakeScroll } from './scroll'

/** How far the picture zooms in. The extra size is also the room it has to pan. */
const ZOOM = 1.26
/** Easing times in ms: larger = softer, slower */
const ZOOM_EASE = 210
const PAN_EASE = 150

interface Pan {
  x: number
  y: number
  extra: number
}
const REST: Pan = { x: 0, y: 0, extra: 0 }
const pans = new WeakMap<HTMLImageElement, Pan>()
/** Current zoom / pan of a picture, for the WebGL cards */
export const panOf = (img: HTMLImageElement | null): Pan => (img && pans.get(img)) || REST

/**
 * Picture zooms in under the mouse and glides left / right / up / down with it.
 * The pan is tied to the zoom, so an edge of the picture can never show.
 * The loop runs only while something is still moving.
 */
export function useHoverPan() {
  const image = useRef<HTMLImageElement>(null)
  const state = useRef({ x: 0, y: 0, z: 0, tx: 0, ty: 0, tz: 0, raf: 0, last: 0 })

  useEffect(() => {
    const s = state.current
    return () => {
      cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [])

  const tick = (now: number) => {
    const s = state.current
    const el = image.current
    if (!el) {
      s.raf = 0
      return
    }
    const dt = clamp(now - s.last, 1, 34)
    s.last = now
    const pan = 1 - Math.exp(-dt / PAN_EASE)
    s.x += (s.tx - s.x) * pan
    s.y += (s.ty - s.y) * pan
    s.z += (s.tz - s.z) * (1 - Math.exp(-dt / ZOOM_EASE))

    const moving =
      Math.abs(s.tz - s.z) > 0.0008 || Math.abs(s.tx - s.x) > 0.0008 || Math.abs(s.ty - s.y) > 0.0008
    if (!moving) {
      s.x = s.tx
      s.y = s.ty
      s.z = s.tz
    }
    const extra = (ZOOM - 1) * s.z
    pans.set(el, { x: s.x, y: s.y, extra })
    wakeScroll()
    el.style.transform = extra
      ? `translate3d(${(-s.x * extra * 50).toFixed(3)}%, ${(-s.y * extra * 50).toFixed(3)}%, 0) scale(${(1 + extra).toFixed(5)})`
      : ''
    s.raf = moving ? requestAnimationFrame(tick) : 0
  }

  const wake = () => {
    const s = state.current
    if (s.raf) return
    s.last = performance.now()
    s.raf = requestAnimationFrame(tick)
  }

  const aim = (e: React.PointerEvent) => {
    const frame = image.current?.parentElement
    if (!frame || e.pointerType === 'touch' || prefersReducedMotion()) return
    const r = frame.getBoundingClientRect()
    const s = state.current
    s.tx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1)
    s.ty = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1)
    // Coming in from rest: zoom straight towards the mouse instead of sliding across
    if (s.z < 0.01) {
      s.x = s.tx
      s.y = s.ty
    }
    s.tz = 1
    wake()
  }

  const leave = () => {
    state.current.tz = 0
    wake()
  }

  return {
    image,
    handlers: { onPointerEnter: aim, onPointerMove: aim, onPointerLeave: leave, onPointerCancel: leave },
  }
}
