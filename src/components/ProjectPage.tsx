import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronsRight } from 'lucide-react'
import { ProjectItem } from '../data/content'
import { getProjectMedia } from '../data/projects'
import { clamp, getLenis, jumpToTop, onScrollFrame, prefersReducedMotion } from '../lib/scroll'

interface ProjectPageProps {
  project: ProjectItem
  next: ProjectItem
  /** 'zoom' = opened from a card, 'next' = arrived from the previous project's end panel */
  entry: 'zoom' | 'next'
  onNext: (project: ProjectItem) => void
}

/** Vertical px needed per horizontal px (lower = faster) */
const PACE = 0.78
/** Extra scroll (in screens) that fills the "Next project" line */
const HOLD = 0.75

/** Frame that starts black, then fades its media in; the media drifts slightly while passing */
const Frame: React.FC<{ className?: string; children: React.ReactNode }> = ({
  className = '',
  children,
}) => (
  <div data-frame className={`pj-frame ${className}`}>
    <div data-media className="pj-media">
      {children}
    </div>
  </div>
)

const LoopVideo: React.FC<{ src: string; poster: string; title: string }> = ({ src, poster, title }) => {
  const ref = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [failed])
  if (failed) return <img src={poster} alt={`${title} preview`} />
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
      aria-label={`${title} video preview`}
      onError={() => setFailed(true)}
    />
  )
}

export const ProjectPage: React.FC<ProjectPageProps> = ({ project, next, entry, onNext }) => {
  const media = getProjectMedia(project)
  const nextMedia = getProjectMedia(next)

  const { frames } = media
  const { whole } = frames
  const wide = whole ? 'pj-wide' : ''

  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const hintRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLButtonElement>(null)
  const lineRef = useRef<HTMLSpanElement>(null)
  const leaving = useRef(false)

  const [horizontal] = useState(
    () => window.matchMedia('(min-width: 900px)').matches && !prefersReducedMotion()
  )
  const [ready, setReady] = useState(false)

  useLayoutEffect(() => {
    jumpToTop()
  }, [])

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), entry === 'next' ? 60 : 90)
    return () => window.clearTimeout(id)
  }, [entry])

  /** End panel slides over the page, takes the next colour, then hands over */
  const goNext = useCallback(async () => {
    if (leaving.current) return
    leaving.current = true
    const panel = panelRef.current
    const stage = stageRef.current
    if (!panel || !stage || !horizontal) {
      onNext(next)
      return
    }
    getLenis()?.stop()
    const left = panel.getBoundingClientRect().left
    stage
      .querySelectorAll<HTMLElement>('[data-frame], [data-copy]')
      .forEach((el) => el.animate([{ opacity: 0.12 }], { duration: 420, fill: 'forwards', easing: 'ease-out' }))
    await panel.animate(
      [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-left}px,0,0)` }],
      { duration: 820, fill: 'forwards', easing: 'cubic-bezier(.7,0,.2,1)' }
    ).finished
    panel.querySelector('[data-next-row]')?.animate([{ opacity: 0 }], { duration: 160, fill: 'forwards' })
    panel.querySelector('[data-next-title]')?.animate([{ color: '#ffffff' }], { duration: 300, fill: 'forwards' })
    await panel.animate([{ backgroundColor: nextMedia.color }], { duration: 340, fill: 'forwards' }).finished
    getLenis()?.start()
    // The user may have pressed Back while the panel was sliding
    if (!panel.isConnected) return
    onNext(next)
  }, [horizontal, next, nextMedia.color, onNext])

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!horizontal || !section || !track) return

    const frames = Array.from(track.querySelectorAll<HTMLElement>('[data-frame]')).map((el) => ({
      el,
      media: el.querySelector<HTMLElement>('[data-media]')!,
      left: 0,
      width: 0,
      level: 0,
    }))
    const rows = Array.from(introRef.current?.querySelectorAll<HTMLElement>('[data-par]') || [])
    let max = 0
    let vw = 0
    let vh = 0
    let lastX = -1

    const measure = () => {
      vw = document.documentElement.clientWidth
      vh = window.innerHeight
      // offsetWidth: the next panel deliberately overflows its slot and must not count
      max = Math.max(0, track.offsetWidth - vw)
      const base = track.getBoundingClientRect().left
      frames.forEach((f) => {
        const r = f.el.getBoundingClientRect()
        f.left = r.left - base
        f.width = r.width
      })
      section.style.height = `${Math.round(max * PACE + vh * (1 + HOLD))}px`
      getLenis()?.resize()
      lastX = -1
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track)

    const off = onScrollFrame(({ y }) => {
      if (leaving.current) return
      const x = clamp(y / PACE, 0, max)
      const moved = lastX < 0 ? 0 : x - lastX
      if (x !== lastX) {
        track.style.transform = `translate3d(${-x.toFixed(2)}px,0,0)`
        const k = clamp(x / (vw * 0.42))
        rows.forEach((row) => {
          const f = Number(row.dataset.par)
          row.style.transform = `translate3d(${(Math.min(x, vw) * (1 - f)).toFixed(1)}px,0,0)`
          row.style.opacity = (1 - k * 1.15).toFixed(3)
        })
        if (introRef.current) introRef.current.style.pointerEvents = k > 0.7 ? 'none' : 'auto'
        if (hintRef.current) hintRef.current.style.opacity = (1 - k * 3).toFixed(3)
      }
      lastX = x

      const speed = Math.abs(moved)
      const level = speed > 46 ? 3 : speed > 24 ? 2 : speed > 9 ? 1 : 0
      frames.forEach((f) => {
        const l = f.left - x
        const on = l < vw * 1.05 && l + f.width > -vw * 0.05
        if (on) {
          if (l < vw * 0.86) f.el.classList.add('pj-on')
          const c = (l + f.width / 2) / vw - 0.5
          f.media.style.transform = whole
            ? `translate3d(${(c * -2.4).toFixed(2)}%,0,0) scale(1.03)`
            : `translate3d(${(c * -7).toFixed(2)}%,0,0) scale(1.16)`
        }
        const lv = on ? level : 0
        if (lv !== f.level) {
          f.level = lv
          f.el.style.filter = lv ? `url(#pj-blur-${lv})` : 'none'
        }
      })

      const p = clamp((y - max * PACE) / (vh * HOLD * 0.94))
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${p.toFixed(3)})`
      if (p >= 1 && max > 0) goNext()
    })

    return () => {
      off()
      ro.disconnect()
    }
  }, [horizontal, goNext, whole])

  const cls = `pj ${horizontal ? 'pj-h' : 'pj-v'} ${ready ? 'pj-ready' : ''} pj-from-${entry}`

  return (
    <section
      ref={sectionRef}
      className={cls}
      style={{ '--pj': media.color, '--pj-deep': media.deep } as React.CSSProperties}
    >
      {/* Horizontal motion blur steps, switched by scroll speed */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        {[4, 10, 20].map((d, i) => (
          <filter key={d} id={`pj-blur-${i + 1}`} x="-8%" width="116%" y="0" height="100%">
            <feGaussianBlur stdDeviation={`${d} 0`} />
          </filter>
        ))}
      </svg>

      <div ref={stageRef} className="pj-stage">
        <svg className="pj-lines" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M ${-120 + i * 34} 760 C ${120 + i * 48} ${430 - i * 16}, ${520 + i * 30} ${250 - i * 10}, ${1340} ${90 + i * 30}`} />
          ))}
        </svg>

        <div ref={trackRef} className="pj-track">
          {/* Intro */}
          <div ref={introRef} className="pj-intro">
            <div data-par="0.5">
              <h1 className="pj-title">{project.title}</h1>
            </div>
            <div className="pj-cols">
              <div data-par="0.34" className="pj-desc">
                <div className="pj-in" style={{ '--d': 1 } as React.CSSProperties}>
                  <p>{project.summary}</p>
                  <p className="mt-3 opacity-80">
                    {project.category} · {project.year}
                  </p>
                </div>
              </div>
              <div data-par="0.18" className="pj-services">
                <div className="pj-in" style={{ '--d': 2 } as React.CSSProperties}>
                  <p className="pj-label">Services</p>
                  <ul>
                    {project.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div data-par="0" className="pj-launch-row">
              <div className="pj-in" style={{ '--d': 3 } as React.CSSProperties}>
                <a className="pj-launch" href={media.link} target="_blank" rel="noreferrer">
                  <span className="pj-dot" aria-hidden="true" />
                  Launch project
                </a>
              </div>
            </div>
          </div>

          <Frame className={`pj-in pj-first ${wide}`}>
            {media.video ? (
              <LoopVideo src={media.video} poster={media.cover} title={project.title} />
            ) : (
              <img src={media.cover} alt={`${project.title} cover`} />
            )}
          </Frame>

          <Frame className={wide}>
            <img src={frames.wide} alt={`${project.title} overview`} />
          </Frame>

          <div data-copy className="pj-copy">
            <p className="pj-label">Challenge</p>
            <p className="pj-statement">{project.challenge}</p>
          </div>

          <div data-frame className={`pj-frame pj-full ${frames.phone ? 'pj-phone' : ''}`}>
            <div data-media className="pj-media">
              <img src={frames.full} alt={`${project.title} ${frames.phone ? 'on a phone' : 'detail'}`} />
            </div>
          </div>

          <div data-copy className="pj-copy">
            <p className="pj-label">Solution</p>
            <p className="pj-statement">{project.solution}</p>
            {project.metrics.length > 0 && (
              <dl className="pj-metrics">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <dt>{m.label}</dt>
                    <dd>{m.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {frames.end.map((f, i) => (
            <Frame key={f.src} className={f.tall ? 'pj-tall' : wide}>
              <img src={f.src} alt={`${project.title} screen ${i + 1}`} />
            </Frame>
          ))}

          {/* Next project */}
          <div className="pj-next-slot">
            <button ref={panelRef} type="button" className="pj-next" onClick={goNext}>
              <span data-next-title className="pj-title pj-next-title">
                {next.title}
              </span>
              <span data-next-row className="pj-next-row">
                Next project
                <span className="pj-next-line">
                  <span ref={lineRef} style={{ background: nextMedia.color }} />
                </span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {horizontal && (
          <div ref={hintRef} className="pj-hint">
            Scroll to explore <ChevronsRight className="w-4 h-4" />
          </div>
        )}
      </div>
    </section>
  )
}
