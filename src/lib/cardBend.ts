/**
 * How project cards react to scrolling. The numbers are fitted to a frame-by-frame
 * measurement of the reference site, and are shared by the WebGL cards (Work page)
 * and the CSS version (home folders, touch screens).
 *
 *  1. arrival: a card enters set back in depth, its leading edge furthest, then settles
 *  2. speed:   while scrolling, the page bows towards the viewer at the top and bottom
 */
export const ARRIVE = 0.17
export const ARRIVE_MS = 240
/** Extra depth of the edge that enters first; fades faster than the arrival itself */
export const TILT = 0.7
export const TILT_MS = 130
/** Widening per (screen heights / second) at distance^2 (in screens) from the middle */
export const BOW = 0.088
export const MAX_SPEED = 3.6
const SPEED_MS = 70

export interface BendState {
  inside: boolean
  arrive: number
  tilt: number
  /** 1 = came in from the bottom, -1 = from the top */
  from: 1 | -1
}

export const newBend = (): BendState => ({ inside: false, arrive: ARRIVE, tilt: 1, from: 1 })

/** Advances one card by dt ms. `top` / `bottom` are its screen position in px. */
export const stepBend = (b: BendState, top: number, bottom: number, vh: number, dt: number, settle: boolean) => {
  const inside = top < vh && bottom > 0
  if (!inside) {
    b.inside = false
    b.arrive = ARRIVE
    b.tilt = 1
    b.from = top >= vh ? 1 : -1
    return
  }
  if (settle) {
    b.arrive = b.tilt = 0
  } else if (b.inside) {
    b.arrive *= Math.exp(-dt / ARRIVE_MS)
    b.tilt *= Math.exp(-dt / TILT_MS)
    if (b.arrive < 0.0004) b.arrive = b.tilt = 0
  }
  b.inside = true
}

/** Scroll speed in screens per second, softened so a wheel notch does not twitch the cards */
export const stepSpeed = (speed: number, v: number, vh: number, dt: number) => {
  const target = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, (v * 60) / vh))
  const next = speed + (target - speed) * (1 - Math.exp(-dt / SPEED_MS))
  return Math.abs(next) < 0.004 && target === 0 ? 0 : next
}
