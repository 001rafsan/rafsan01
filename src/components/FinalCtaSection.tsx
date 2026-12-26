import React, { useEffect, useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useSectionProgress } from '../lib/useSectionProgress'
import { CTA_STRIP_IMAGES, CTA_TAG_LOGOS, SiteContent } from '../data/content'
import { TypewriterWord } from './TypewriterWord'
import { RouteId } from './Navbar'

interface FinalCtaSectionProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
}

/**
 * Hardware-accelerated WebGL curved portfolio wall matching Image 2:
 * - 3 flat sharp rectangular tiles side-by-side in the center
 * - Dramatic concave barrel/cylinder flare on the outer left & right edges (taller outward flare + soft edge blur/fade)
 * - Continuous smooth horizontal motion accelerated by scroll velocity, synced with the walking founder video
 */
const CurvedPortfolioWall: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false })
    if (!gl) return

    const vsSource = `
      attribute vec2 a_pos;
      varying vec2 v_uv;
      void main() {
        v_uv = a_pos * 0.5 + 0.5;
        gl_Position = vec4(a_pos, 0.0, 1.0);
      }
    `

    // Fragment shader: projects flat 3-card center strip into concave cylindrical outer walls matching Image 2
    const fsSource = `
      precision highp float;
      varying vec2 v_uv;
      uniform sampler2D u_atlas;
      uniform float u_offset;
      uniform float u_aspect;
      uniform float u_tileCount;

      // Sample seamless horizontal tiled strip from packed 10-tile atlas
      vec4 sampleStrip(float sx, float sy) {
        if (sy < 0.0 || sy > 1.0) return vec4(0.9765, 0.9765, 0.9765, 0.0);
        float total = u_tileCount;
        float pos = mod(sx + u_offset, total);
        if (pos < 0.0) pos += total;
        float tileIdx = floor(pos);
        float localX = fract(pos);

        // Clean white gap between sharp rectangular tiles (matching Image 2)
        float gap = 0.055;
        if (localX < gap * 0.5 || localX > 1.0 - gap * 0.5) {
          return vec4(0.9765, 0.9765, 0.9765, 0.0);
        }
        float innerX = (localX - gap * 0.5) / (1.0 - gap);
        float atlasU = (tileIdx + innerX) / total;
        vec4 col = texture2D(u_atlas, vec2(atlasU, 1.0 - sy));
        return vec4(col.rgb, 1.0);
      }

      void main() {
        // Screen x in [-1, 1], y in [-1, 1]
        float x = v_uv.x * 2.0 - 1.0;
        float y = v_uv.y * 2.0 - 1.0;
        float ax = abs(x);

        // Center ~73% of viewport holds 3 completely flat sharp tiles; outer edges flare concave outward!
        float flatLimit = 0.72;
        float edge = clamp((ax - flatLimit) / (1.0 - flatLimit), 0.0, 1.0);
        float flare = edge * edge;

        // Concave cylinder: outer edges become TALLER (so y maps narrower inside the tile),
        // creating the exact curved top/bottom concave arc visible on the far-left & far-right of Image 2
        float halfStripH = mix(0.62, 0.96, flare);
        float sy = (y / halfStripH) * 0.5 + 0.5;

        // Foreshortening along the curved outer wall so outer cards bend smoothly away from viewer
        float warpedX = sign(x) * (min(ax, flatLimit) + (max(0.0, ax - flatLimit)) * (1.0 + 0.65 * flare));

        // 3 tiles span across the flat center (~3.85 tiles visible across full width)
        float tilesVisible = mix(2.2, 3.85, clamp((u_aspect - 2.2) / 2.2, 0.0, 1.0));
        float sx = warpedX * (tilesVisible * 0.5);

        // Soft directional blur on the curved outer edges for realistic lens falloff
        vec4 col = sampleStrip(sx, sy);
        if (edge > 0.05) {
          float b = edge * 0.022;
          vec4 c1 = sampleStrip(sx - b, sy);
          vec4 c2 = sampleStrip(sx + b, sy);
          vec4 c3 = sampleStrip(sx - b * 2.0, sy);
          vec4 c4 = sampleStrip(sx + b * 2.0, sy);
          col = (col * 0.34 + c1 * 0.22 + c2 * 0.22 + c3 * 0.11 + c4 * 0.11);
        }

        // Smooth alpha feather into #f9f9f9 at outer 12% left/right edges
        float edgeFade = 1.0 - smoothstep(0.84, 1.0, ax);
        float alpha = col.a * edgeFade;

        // Crisp subtle top/bottom anti-aliasing on the curved tile edge
        float yEdge = smoothstep(0.0, 0.014, sy) * smoothstep(1.0, 0.986, sy);
        alpha *= yEdge;

        gl_FragColor = vec4(col.rgb, alpha);
      }
    `

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      return sh
    }

    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSource))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSource))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    )
    const loc = gl.getAttribLocation(prog, 'a_pos')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const uOffset = gl.getUniformLocation(prog, 'u_offset')
    const uAspect = gl.getUniformLocation(prog, 'u_aspect')
    const uTileCount = gl.getUniformLocation(prog, 'u_tileCount')

    // Build horizontal packed texture atlas from all 10 portfolio strip images
    const count = CTA_STRIP_IMAGES.length
    const tileW = 480
    const tileH = 340
    const atlas = document.createElement('canvas')
    atlas.width = tileW * count
    atlas.height = tileH
    const actx = atlas.getContext('2d')!
    actx.fillStyle = '#eceee9'
    actx.fillRect(0, 0, atlas.width, atlas.height)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    const uploadAtlas = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas)
    }
    uploadAtlas()

    let cancelled = false
    let pending = CTA_STRIP_IMAGES.length
    CTA_STRIP_IMAGES.forEach((src, i) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        if (cancelled) return
        // Cover-crop into each atlas slot
        const sr = img.naturalWidth / img.naturalHeight
        const dr = tileW / tileH
        let sx = 0
        let sy = 0
        let sw = img.naturalWidth
        let sh = img.naturalHeight
        if (sr > dr) {
          sw = img.naturalHeight * dr
          sx = (img.naturalWidth - sw) / 2
        } else {
          sh = img.naturalWidth / dr
          sy = (img.naturalHeight - sh) / 2
        }
        actx.drawImage(img, sx, sy, sw, sh, i * tileW, 0, tileW, tileH)
        // One GPU upload once everything is drawn (was one 4800px upload per image)
        if (--pending === 0) uploadAtlas()
      }
      img.onerror = () => {
        if (--pending === 0 && !cancelled) uploadAtlas()
      }
      img.src = src
    })

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = parent.clientWidth
      const h = parent.clientHeight
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    let offset = 1.8
    let scrollBoost = 0
    let lastY = window.scrollY
    let lastTime = performance.now()
    let rafId = 0

    const onScroll = () => {
      const y = window.scrollY
      const dy = Math.abs(y - lastY)
      lastY = y
      scrollBoost = Math.min(3.2, scrollBoost + dy * 0.03)
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      scrollBoost *= Math.pow(0.12, dt)

      // 1 tile every 6.5s matching atlasuiuxdesign.com
      const speed = (1 / 6.5) * (1 + scrollBoost * 1.4)
      offset = (offset + speed * dt) % count

      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform1f(uOffset, offset)
      gl.uniform1f(uAspect, canvas.width / Math.max(1, canvas.height))
      gl.uniform1f(uTileCount, count)
      gl.drawArrays(gl.TRIANGLES, 0, 6)

      rafId = requestAnimationFrame(tick)
    }

    // Only render while the wall is on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(rafId)
      lastTime = performance.now()
      rafId = e.isIntersecting ? requestAnimationFrame(tick) : 0
    })
    io.observe(canvas)

    return () => {
      io.disconnect()
      cancelled = true
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return <canvas ref={canvasRef} className="block w-full h-full" />
}

/** Shader compile + image decode are heavy, so they wait until the wall is about to be seen */
const CurvedPortfolioCanvas: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setNear(true)
        io.disconnect()
      },
      { rootMargin: '120% 0px' }
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="w-full h-full">
      {near && <CurvedPortfolioWall />}
    </div>
  )
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ content, onNavigate }) => {
  const trackRef = useRef<HTMLDivElement>(null)

  const smooth = useSectionProgress(trackRef, ['start start', 'end end'])

  const leftWordX = useTransform(smooth, [0, 0.58], [0, -140])
  const rightWordX = useTransform(smooth, [0, 0.58], [0, 140])
  const bannerOpacity = useTransform(smooth, [0, 0.45, 0.62], [1, 0.45, 0])
  const ruleOpacity = useTransform(smooth, [0, 0.28], [1, 0])

  const cardClipPath = useTransform(smooth, (p) => {
    const t = Math.min(1, Math.max(0, p / 0.72))
    const e = 1 - Math.pow(1 - t, 3)
    const topInset = 44 - e * 44
    const sideInset = 31 - e * 31
    return `inset(${topInset.toFixed(2)}% ${sideInset.toFixed(2)}% 0% round 40px)`
  })

  const ctaContentOpacity = useTransform(smooth, [0.48, 0.78], [0, 1])
  const ctaContentY = useTransform(smooth, [0.48, 0.78], [28, 0])

  return (
    <section className="bg-[#f9f9f9] rounded-b-[32px] pb-14 md:pb-16 overflow-x-clip">
      {/* Sticky Expanding Stage: Rafsan [3D] Studio -> Expanding Dark Grid CTA Card */}
      <div ref={trackRef} className="relative h-[155vh] lg:h-[175vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-start pt-[92px] md:pt-[102px] px-4 md:px-10">
          {/* Giant Brand Banner layer */}
          <motion.div
            style={{ opacity: bannerOpacity }}
            className="max-w-[1320px] w-full mx-auto px-2 md:px-6 select-none relative z-0"
          >
            <div className="flex items-center justify-center gap-6 sm:gap-10 md:gap-14">
              <motion.span
                style={{ x: leftWordX, fontSize: 'clamp(44px, 10.6vw, 182px)' }}
                className="font-display font-semibold text-[#000000] tracking-[-0.05em] leading-[0.95]"
              >
                {content.banner.left}
              </motion.span>

              <motion.span
                style={{ x: rightWordX, fontSize: 'clamp(44px, 10.6vw, 182px)' }}
                className="font-display font-semibold text-[#000000] tracking-[-0.05em] leading-[0.95]"
              >
                {content.banner.right}
              </motion.span>
            </div>

            <motion.div
              style={{ opacity: ruleOpacity }}
              className="mt-5 md:mt-6 flex items-center gap-4"
            >
              <span className="font-mono-label text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[#000000] whitespace-nowrap">
                {content.banner.leftTag}
              </span>
              <div className="h-px flex-1 bg-[#e1e3e1]" />
              <span className="font-mono-label text-[11px] sm:text-[12px] tracking-[0.14em] uppercase text-[#000000] whitespace-nowrap">
                {content.banner.rightTag}
              </span>
            </motion.div>
          </motion.div>

          {/* Expanding Dark Grid CTA Card */}
          <div className="absolute inset-x-4 md:inset-x-10 top-[104px] bottom-[32px] flex items-center justify-center z-10 pointer-events-none">
            <motion.div
              style={{ clipPath: cardClipPath }}
              className="pointer-events-auto w-full max-w-[1260px] h-full bg-dark-grid text-white px-6 sm:px-12 md:px-20 flex flex-col items-center justify-center text-center shadow-[0_32px_80px_-24px_rgba(0,0,0,0.45)]"
            >
              <motion.div
                style={{
                  opacity: ctaContentOpacity,
                  y: ctaContentY,
                }}
                className="flex flex-col items-center"
              >
                <h2
                  className="font-display font-semibold uppercase tracking-[-0.04em] leading-[0.94] text-white"
                  style={{ fontSize: 'clamp(34px, 6.4vw, 94px)' }}
                >
                  <span className="block">{content.finalCta.line1}</span>
                  <span className="block mt-2">
                    {content.finalCta.line2Prefix}{' '}
                    <TypewriterWord words={content.finalCta.words} theme="dark" />
                  </span>
                </h2>

                <p className="mt-7 text-[16px] md:text-[18px] leading-[1.65] text-[#b8b8b8] max-w-[500px] mx-auto">
                  {content.finalCta.subtitle}
                </p>

                <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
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
                    onClick={() => onNavigate('contact', 'contact-form')}
                    className="font-ui inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-[#c084fc] transition-colors cursor-pointer group px-2 py-2"
                  >
                    <span>{content.finalCta.sendMessage}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom WebGL Concave-Curved Portfolio Wall (clean without walking figure) */}
      <div className="relative mt-4 pt-4 pb-2">
        <div className="relative w-full h-[310px] sm:h-[360px] md:h-[410px]">
          <CurvedPortfolioCanvas />
        </div>
      </div>
    </section>
  )
}
