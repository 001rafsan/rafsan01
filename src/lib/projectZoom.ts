import { getLenis, jumpTo } from './scroll'

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms))

/** Paper + sharp clones of the visible cards + a colour layer, all in one fixed overlay */
function buildScene(source: HTMLElement, color: string) {
  const vw = document.documentElement.clientWidth
  const vh = window.innerHeight
  const r = source.getBoundingClientRect()
  const cx = r.left + r.width / 2
  const cy = r.top + r.height / 2
  const S = Math.max(vw / r.width, vh / r.height) * 1.15

  const overlay = document.createElement('div')
  overlay.dataset.curtain = 'true'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.style.cssText = 'position:fixed;inset:0;z-index:55;overflow:hidden;'

  const paper = document.createElement('div')
  paper.style.cssText = 'position:absolute;inset:0;background:#f9f9f9;'
  const camera = document.createElement('div')
  camera.style.cssText = 'position:absolute;inset:0;will-change:transform;'
  const flood = document.createElement('div')
  flood.style.cssText = `position:absolute;inset:0;opacity:0;background:${color};`

  const cards = [source]
  if (S < 4) {
    document.querySelectorAll<HTMLElement>('[data-zoom]').forEach((el) => {
      const b = el.getBoundingClientRect()
      if (el !== source && b.bottom > 0 && b.top < vh && cards.length < 4) cards.push(el)
    })
  }
  cards.forEach((el) => {
    const b = el.getBoundingClientRect()
    const from = el.querySelector('img')
    if (!from) return
    const img = document.createElement('img')
    img.src = from.currentSrc || from.src
    const w = b.width * S
    const h = b.height * S
    const frame = document.createElement('div')
    frame.style.cssText = `position:absolute;overflow:hidden;width:${w}px;height:${h}px;left:${vw / 2 + (b.left - cx) * S}px;top:${vh / 2 + (b.top - cy) * S}px;border-radius:${16 * S}px;`
    img.style.cssText = 'display:block;object-fit:cover;max-width:none;width:100%;height:100%;'
    frame.appendChild(img)
    camera.appendChild(frame)

    // Hovered cards are zoomed / panned: pick the picture up exactly where it is
    const t = el.classList.contains('wk-frame') ? getComputedStyle(from).transform : 'none'
    if (t !== 'none') {
      const m = new DOMMatrixReadOnly(t)
      img.animate(
        [
          { transform: `translate(${m.e * S}px, ${m.f * S}px) scale(${m.a})` },
          { transform: 'translate(0px, 0px) scale(1)' },
        ],
        { duration: 800, delay: 160, fill: 'both', easing: 'cubic-bezier(.45,0,.3,1)' }
      )
    }
  })

  overlay.append(paper, camera, flood)
  document.body.appendChild(overlay)

  const at = (k: number, skew: number) =>
    `translate(${((cx - vw / 2) * k).toFixed(1)}px, ${((cy - vh / 2) * k).toFixed(1)}px) scale(${(1 / S + (1 - 1 / S) * (1 - k)).toFixed(4)}) skewX(${skew}deg)`

  return { overlay, paper, camera, flood, at }
}

/**
 * Card -> project page transition, timed from the reference recording:
 * labels fade, the camera dives into the clicked card (neighbours fly past),
 * the frame floods with the project colour, then the new page starts on that colour.
 *
 * The clone is laid out at its FINAL size and scaled down to the card at the start,
 * so the zoom stays sharp and only transform / opacity animate.
 */
export async function playProjectZoom(source: HTMLElement, color: string, onCovered: () => void) {
  getLenis()?.stop()
  const { overlay, paper, camera, flood, at } = buildScene(source, color)

  paper.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'both', easing: 'ease-out' })
  camera.animate(
    [
      { transform: at(1, 0), offset: 0 },
      { transform: at(0.94, 0), offset: 0.18 },
      { transform: at(0.42, -3), offset: 0.6 },
      { transform: at(0, 0), offset: 1 },
    ],
    { duration: 900, delay: 160, fill: 'both', easing: 'cubic-bezier(.45,0,.3,1)' }
  )
  flood.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 380,
    delay: 640,
    fill: 'both',
    easing: 'ease-in-out',
  })

  await wait(1080)
  onCovered()
  getLenis()?.start()
  await wait(120)
  await overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'both' }).finished
  overlay.remove()
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))

const colorSheet = (color: string) => {
  const el = document.createElement('div')
  el.dataset.curtain = 'true'
  el.setAttribute('aria-hidden', 'true')
  el.style.cssText = `position:fixed;inset:0;z-index:56;background:${color};`
  document.body.appendChild(el)
  return el
}

/**
 * The same move in reverse: the project colour closes over the page, then the camera
 * pulls back until the picture sits in its card again.
 * `onCovered` swaps the page, `findCard` runs once the new page is in place.
 */
export async function playProjectZoomBack(
  color: string,
  onCovered: () => void,
  findCard: () => HTMLElement | null
) {
  getLenis()?.stop()
  const sheet = colorSheet(color)
  await sheet.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'both', easing: 'ease-out' })
    .finished
  onCovered()
  await nextFrame()
  await nextFrame()

  let card = findCard()
  if (card) {
    const r = card.getBoundingClientRect()
    const vh = window.innerHeight
    if (r.bottom < vh * 0.15 || r.top > vh * 0.85) {
      jumpTo(Math.max(0, window.scrollY + r.top + r.height / 2 - vh / 2))
      await nextFrame()
      await nextFrame()
      card = findCard()
    }
  }

  if (card?.querySelector('img')) {
    const { overlay, paper, camera, flood, at } = buildScene(card, color)
    const picture = camera.querySelector('img')
    // Wait for the picture, but never hold the page for it
    if (picture) await Promise.race([picture.decode().catch(() => {}), wait(350)])
    flood.style.opacity = '1'
    camera.style.transform = at(0, 0)
    await nextFrame()
    sheet.remove()

    flood.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'both', easing: 'ease-in-out' })
    paper.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 320,
      delay: 640,
      fill: 'both',
      easing: 'ease-in',
    })
    await camera.animate(
      [
        { transform: at(0, 0), offset: 0 },
        { transform: at(0.58, 3), offset: 0.45 },
        { transform: at(1, 0), offset: 1 },
      ],
      { duration: 860, delay: 100, fill: 'both', easing: 'cubic-bezier(.45,0,.2,1)' }
    ).finished
    getLenis()?.start()
    await overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'both' }).finished
    overlay.remove()
    return
  }

  getLenis()?.start()
  await sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'both' }).finished
  sheet.remove()
}

/** Project <-> project through browser history: the other project's colour slides over */
export async function playProjectSlide(color: string, from: 'left' | 'right', onCovered: () => void) {
  getLenis()?.stop()
  const sheet = colorSheet(color)
  await sheet.animate(
    [{ transform: `translate3d(${from === 'left' ? -100 : 100}%,0,0)` }, { transform: 'none' }],
    { duration: 720, fill: 'both', easing: 'cubic-bezier(.7,0,.2,1)' }
  ).finished
  onCovered()
  getLenis()?.start()
  await nextFrame()
  await nextFrame()
  await sheet.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'both' }).finished
  sheet.remove()
}
