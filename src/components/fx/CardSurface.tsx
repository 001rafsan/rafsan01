import React, { useEffect, useRef } from 'react'
import { BendState, BOW, newBend, stepBend, stepSpeed, TILT } from '../../lib/cardBend'
import { onScrollFrame, prefersReducedMotion, wakeScroll } from '../../lib/scroll'
import { panOf } from '../../lib/useHoverPan'

const VERT = `#version 300 es
in vec2 a;
uniform vec4 u_rect;   // x, y, w, h on screen
uniform vec2 u_view;
uniform float u_pad;    // extra canvas above and below the screen, in px
uniform vec4 u_bend;   // arrival, tilt, side it came from, scroll speed
out vec2 v_uv;
void main(){
  v_uv = a;
  vec2 p = u_rect.xy + a * u_rect.zw;
  float cx = u_view.x * .5;
  float outer = abs(p.x - cx) / cx;
  float lead = u_bend.z > 0. ? 1. - a.y : a.y;
  float depth = u_bend.x * (.6 + .4 * outer) * (1. + ${TILT.toFixed(2)} * u_bend.y * lead * lead);
  float s = 1. / (1. + depth);
  float my = u_rect.y + u_rect.w * .5;
  p = vec2(cx + (p.x - cx) * s, my + (p.y - my) * s);
  float dy = p.y / u_view.y - .5;
  p.x = cx + (p.x - cx) * (1. + ${BOW.toFixed(4)} * abs(u_bend.w) * dy * dy);
  gl_Position = vec4(p.x / cx - 1., 1. - 2. * (p.y + u_pad) / (u_view.y + 2. * u_pad), 0., 1.);
}`

const FRAG = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_tex;
uniform sampler2D u_top;   // badge, bends with the card but does not zoom with the picture
uniform vec2 u_size;    // card size in px
uniform vec2 u_cover;   // part of the picture that is visible (object-fit: cover)
uniform vec3 u_pan;     // hover pan x, y and extra zoom
uniform float u_radius;
out vec4 o;
void main(){
  vec2 q = abs((v_uv - .5) * u_size) - u_size * .5 + u_radius;
  float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - u_radius;
  float alpha = clamp(-d / max(fwidth(d), .0001), 0., 1.);
  vec2 uv = (v_uv - .5 + u_pan.xy * u_pan.z * .5) / (1. + u_pan.z);
  vec4 top = texture(u_top, v_uv);
  o = vec4(texture(u_tex, .5 + uv * u_cover).rgb * (1. - top.a) + top.rgb, 1.) * alpha;
}`

/** Desktop with a mouse and WebGL 2; everything else keeps the CSS version */
export const canBendCards = () =>
  typeof WebGL2RenderingContext !== 'undefined' &&
  window.matchMedia('(min-width: 768px) and (hover: hover) and (pointer: fine)').matches &&
  !prefersReducedMotion()

interface Card {
  el: HTMLElement
  img: HTMLImageElement
  tex: WebGLTexture | null
  top: WebGLTexture | null
  aspect: number
  x: number
  y: number
  w: number
  h: number
  bend: BendState
}

const COLS = 14
const ROWS = 22
/** Spare canvas above and below the screen, in screen heights */
const PAD = 0.15
/** Longer than the filter's own animation (0.36s + spring settle) */
const SHUFFLE_MS = 650

/**
 * Draws every `[data-card]` picture inside `root` on one screen-sized canvas, as a sheet that
 * bends while scrolling. The DOM card stays in place underneath (layout, clicks, hover,
 * keyboard, screen readers) and is only made transparent once its picture is on the canvas.
 */
export const CardSurface: React.FC<{
  root: React.RefObject<HTMLElement | null>
  onFail: () => void
}> = ({ root, onFail }) => {
  const host = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const page = root.current
    const holder = host.current
    if (!page || !holder) return

    // Created here, not in JSX: a canvas whose context was released cannot be reused
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'position:absolute;top:0;left:0;display:block;will-change:transform;'
    holder.appendChild(canvas)
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, powerPreference: 'high-performance' })
    if (!gl) {
      canvas.remove()
      onFail()
      return
    }

    const program = gl.createProgram()!
    ;[
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ].forEach(([type, src]) => {
      const sh = gl.createShader(type as number)!
      gl.shaderSource(sh, src as string)
      gl.compileShader(sh)
      gl.attachShader(program, sh)
    })
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Card surface:', gl.getProgramInfoLog(program))
      canvas.remove()
      onFail()
      return
    }
    gl.useProgram(program)
    const u = (n: string) => gl.getUniformLocation(program, n)
    const loc = {
      rect: u('u_rect'), view: u('u_view'), pad: u('u_pad'), bend: u('u_bend'),
      size: u('u_size'), cover: u('u_cover'), tex: u('u_tex'), top: u('u_top'), pan: u('u_pan'), radius: u('u_radius'),
    }

    // Grid mesh, shared by all cards
    const points: number[] = []
    const index: number[] = []
    for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) points.push(i / COLS, j / ROWS)
    for (let j = 0; j < ROWS; j++)
      for (let i = 0; i < COLS; i++) {
        const k = j * (COLS + 1) + i
        index.push(k, k + 1, k + COLS + 1, k + 1, k + COLS + 2, k + COLS + 1)
      }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW)
    const a = gl.getAttribLocation(program, 'a')
    gl.enableVertexAttribArray(a)
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    gl.uniform1i(loc.tex, 0)
    gl.uniform1i(loc.top, 1)
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)

    const texture = (source: TexImageSource) => {
      const tex = gl.createTexture()
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
      gl.generateMipmap(gl.TEXTURE_2D)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      return tex
    }

    /** Several cards can share one picture: upload it once */
    const pictures = new Map<string, WebGLTexture | null>()

    let fontsReady = false
    document.fonts.ready.then(() => {
      fontsReady = true
      wakeScroll()
    })

    /** Copies the badge on the card (a span with text) to a texture as large as the card */
    const drawTop = (c: Card) => {
      const k = Math.min(window.devicePixelRatio || 1, 2) >= 1.5 ? 2 : 1.5
      const t = document.createElement('canvas')
      t.width = Math.max(1, Math.round(c.w * k))
      t.height = Math.max(1, Math.round(c.h * k))
      const ctx = t.getContext('2d')!
      ctx.scale(k, k)
      c.el.querySelectorAll<HTMLElement>('span').forEach((s) => {
        const css = getComputedStyle(s)
        const [w, h] = [s.offsetWidth, s.offsetHeight]
        const [x, y] = [s.offsetLeft, s.offsetTop]
        ctx.beginPath()
        ctx.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, Math.min(h / 2, parseFloat(css.borderTopLeftRadius) || 0))
        ctx.fillStyle = css.backgroundColor
        ctx.fill()
        if (parseFloat(css.borderTopWidth)) {
          ctx.strokeStyle = css.borderTopColor
          ctx.stroke()
        }
        ctx.fillStyle = css.color
        ctx.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`
        ctx.letterSpacing = css.letterSpacing === 'normal' ? '0px' : css.letterSpacing
        ctx.textBaseline = 'middle'
        const text = s.textContent?.trim() || ''
        ctx.fillText(
          css.textTransform === 'uppercase' ? text.toUpperCase() : text,
          x + parseFloat(css.paddingLeft) + parseFloat(css.borderLeftWidth),
          y + h / 2 + 0.5
        )
      })
      return texture(t)
    }

    /** False while the picture is still loading */
    const upload = (c: Card) => {
      if (!fontsReady || !c.img.complete || !c.img.naturalWidth) return false
      const src = c.img.currentSrc || c.img.src
      if (!pictures.has(src)) pictures.set(src, texture(c.img))
      c.aspect = c.img.naturalWidth / c.img.naturalHeight
      c.top = drawTop(c)
      c.tex = pictures.get(src)!
      return true
    }

    const onLoad = () => wakeScroll()
    let cards: Card[] = []
    const showDom = () => cards.forEach((c) => (c.el.style.opacity = ''))
    const scan = () => {
      const old = new Map(cards.map((c) => [c.el, c]))
      cards = Array.from(page.querySelectorAll<HTMLElement>('[data-card]')).flatMap((el) => {
        const known = old.get(el)
        old.delete(el)
        if (known) return known
        const img = el.querySelector('img')
        if (!img) return []
        img.addEventListener('load', onLoad)
        return { el, img, tex: null, top: null, aspect: 1, x: 0, y: 0, w: 1, h: 1, bend: newBend() }
      })
      old.forEach((c) => {
        c.img.removeEventListener('load', onLoad)
        gl.deleteTexture(c.top)
      })
    }

    let vw = 1
    let vh = 1
    let radius = 18
    let pad = 0
    let hostTop = 0
    const measure = () => {
      vw = document.documentElement.clientWidth
      vh = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const W = Math.round(vw * dpr)
      pad = Math.round(vh * PAD)
      const H = Math.round((vh + pad * 2) * dpr)
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W
        canvas.height = H
        canvas.style.width = `${vw}px`
        canvas.style.height = `${vh + pad * 2}px`
        gl.viewport(0, 0, W, H)
      }
      const y = window.scrollY
      const at = holder.getBoundingClientRect()
      hostTop = at.top + y
      canvas.style.left = `${-at.left}px`
      cards.forEach((c) => {
        const r = c.el.getBoundingClientRect()
        c.x = r.left
        c.y = r.top + y
        // A new size needs a new badge
        if (c.tex && (Math.abs(c.w - r.width) > 1 || Math.abs(c.h - r.height) > 1)) {
          gl.deleteTexture(c.top)
          c.tex = c.top = null
          c.el.style.opacity = ''
        }
        c.w = r.width
        c.h = r.height
      })
      if (cards[0]) radius = parseFloat(getComputedStyle(cards[0].el).borderTopLeftRadius) || 0
      wakeScroll()
    }
    scan()
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.documentElement)
    ro.observe(page)

    // While the category filter shuffles the grid, the real cards show (they look the same at
    // rest), then the canvas picks up their new places.
    let paused = true
    let placeNext = true
    let timer = 0
    const pause = () => {
      if (!paused) {
        paused = true
        showDom()
        gl.clear(gl.COLOR_BUFFER_BIT)
      }
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        scan()
        measure()
        paused = false
        placeNext = true
        wakeScroll()
      }, SHUFFLE_MS)
    }
    pause()
    const grid = page.querySelector('[data-card-grid]')
    const mo = new MutationObserver(pause)
    if (grid) mo.observe(grid, { childList: true })

    let speed = 0
    let lastY = -1
    let last = performance.now()
    let dirty = true
    let lost = false

    const off = onScrollFrame(({ y, dy, v }) => {
      if (lost || paused) return
      const now = performance.now()
      const dt = Math.min(50, Math.max(1, now - last))
      last = now
      // Page was placed here (first view, Back button), not scrolled: show the cards at rest
      const placed = placeNext || (y !== lastY && dy === 0)
      placeNext = false
      lastY = y
      speed = placed ? 0 : stepSpeed(speed, v, vh, dt)

      let busy = speed !== 0
      let budget = 1
      const shown: Card[] = []
      cards.forEach((c) => {
        const top = c.y - y
        stepBend(c.bend, top, top + c.h, vh, dt, placed)
        // Prepare pictures a little ahead, one per frame so scrolling never hitches
        if (!c.tex && top < vh * 1.8 && top + c.h > -vh * 0.8) {
          if (budget > 0 && upload(c)) budget--
          if (c.tex) busy = true
        }
        if (c.bend.inside && c.bend.arrive) busy = true
        if (c.tex && top < vh * 1.15 && top + c.h > -vh * 0.15) shown.push(c)
      })

      if (shown.length || dirty) gl.clear(gl.COLOR_BUFFER_BIT)
      dirty = shown.length > 0
      // The canvas travels with the page, so pictures and text can never drift apart,
      // even when the browser scrolls a frame ahead of this script
      if (dirty) canvas.style.transform = `translate3d(0,${y - pad - hostTop}px,0)`
      gl.uniform2f(loc.view, vw, vh)
      gl.uniform1f(loc.pad, pad)
      gl.uniform1f(loc.radius, radius)
      shown.forEach((c) => {
        const frame = c.w / c.h
        const pan = panOf(c.img)
        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, c.top)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, c.tex)
        gl.uniform4f(loc.rect, c.x, c.y - y, c.w, c.h)
        gl.uniform4f(loc.bend, c.bend.arrive, c.bend.tilt, c.bend.from, speed)
        gl.uniform2f(loc.size, c.w, c.h)
        gl.uniform2f(loc.cover, Math.min(1, frame / c.aspect), Math.min(1, c.aspect / frame))
        gl.uniform3f(loc.pan, pan.x, pan.y, pan.extra)
        gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_SHORT, 0)
        if (c.el.style.opacity !== '0') c.el.style.opacity = '0'
      })
      if (busy) wakeScroll()
    })

    const onLost = (e: Event) => {
      e.preventDefault()
      lost = true
      showDom()
      onFail()
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      off()
      ro.disconnect()
      mo.disconnect()
      window.clearTimeout(timer)
      cards.forEach((c) => c.img.removeEventListener('load', onLoad))
      canvas.removeEventListener('webglcontextlost', onLost)
      showDom()
      canvas.remove()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [root, onFail])

  return <div ref={host} className="absolute top-0 left-0 z-0 pointer-events-none" aria-hidden="true" />
}
