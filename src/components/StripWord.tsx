import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'

interface StripWordProps {
  word: string
  mode: 'in' | 'out' | 'idle'
  direction?: 'up' | 'down'
  baseDelay?: number
  className?: string
  dotColor?: string
  showDot?: boolean
}

/**
 * Exact OVRA vertical strip-mask animation component:
 * Splits a heavy lowercase word into vertical strips sliding through masks
 * with seeded LCG random staggers via the Web Animations API.
 */
export const StripWord: React.FC<StripWordProps> = ({
  word,
  mode,
  direction = 'up',
  baseDelay = 0,
  className = '',
  dotColor = '#a855f7',
  showDot = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const ghostRef = useRef<HTMLSpanElement>(null)
  const [stripWidth, setStripWidth] = useState(22)
  const [wordWidth, setWordWidth] = useState(0)

  const measure = () => {
    const ghost = ghostRef.current
    if (!ghost) return
    const w = ghost.getBoundingClientRect().width
    const scale = Math.min(window.innerWidth / 1440, window.innerHeight / 810)
    const sw = Math.max(6, Math.round(24 * Math.max(0.65, scale)))
    setStripWidth(sw)
    setWordWidth(Math.ceil(w))
  }

  useLayoutEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [word])

  const stripCount = wordWidth > 0 ? Math.ceil(wordWidth / stripWidth) + 1 : 0

  // Deterministic LCG matching the OVRA spec
  const getRandom = (idx: number) => {
    let s = (word.length * 7 + (word.charCodeAt(0) || 65)) % 233280
    for (let k = 0; k <= idx; k++) {
      s = (s * 9301 + 49297) % 233280
    }
    return s / 233280
  }

  useEffect(() => {
    const root = containerRef.current
    if (!root || stripCount === 0) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const spans = root.querySelectorAll<HTMLSpanElement>('[data-strip-inner]')

    spans.forEach((span, idx) => {
      span.getAnimations().forEach((a) => a.cancel())

      if (prefersReduced || mode === 'idle') {
        span.style.transform = mode === 'out' ? 'translateY(-105%)' : 'none'
        return
      }

      const r = getRandom(idx)
      const delay = baseDelay + r * 260

      if (mode === 'in') {
        const startY = direction === 'up' ? 'translateY(105%)' : 'translateY(-105%)'
        span.animate(
          [{ transform: startY }, { transform: 'translateY(0%)' }],
          {
            duration: 330,
            delay,
            easing: 'cubic-bezier(.22,.8,.3,1)',
            fill: 'both',
          }
        )
      } else if (mode === 'out') {
        const endY = direction === 'up' ? 'translateY(-105%)' : 'translateY(105%)'
        span.animate(
          [{ transform: 'translateY(0%)' }, { transform: endY }],
          {
            duration: 330,
            delay,
            easing: 'cubic-bezier(.6,0,.8,.4)',
            fill: 'both',
          }
        )
      }
    })
  }, [mode, direction, baseDelay, stripCount, word])

  return (
    <div
      ref={containerRef}
      className={`relative inline-block select-none pointer-events-none ${className}`}
      style={{
        width: wordWidth > 0 ? `${wordWidth}px` : 'auto',
        lineHeight: 1.16,
      }}
      aria-label={word}
    >
      {/* Hidden ghost span for exact font width measurement */}
      <span
        ref={ghostRef}
        className="inline-block opacity-0 whitespace-nowrap font-display font-extrabold tracking-[-0.045em] lowercase"
        aria-hidden="true"
      >
        {word}
        {showDot && (
          <span
            className="inline-block rounded-full ml-[0.06em] align-baseline"
            style={{ width: '0.18em', height: '0.18em' }}
          />
        )}
      </span>

      {/* Vertical strip-masked slices */}
      {Array.from({ length: stripCount }).map((_, i) => (
        <div
          key={`${word}-${i}-${stripWidth}`}
          className="absolute top-0 h-full overflow-hidden"
          style={{
            left: `${i * stripWidth}px`,
            width: `${stripWidth + 0.8}px`,
          }}
          aria-hidden="true"
        >
          <span
            data-strip-inner
            className="block absolute top-0 whitespace-nowrap font-display font-extrabold tracking-[-0.045em] lowercase"
            style={{
              left: `${-i * stripWidth}px`,
              width: `${wordWidth}px`,
              transform: mode === 'in' ? 'translateY(105%)' : 'translateY(0%)',
            }}
          >
            {word}
            {showDot && (
              <span
                className="inline-block rounded-full ml-[0.06em] align-baseline"
                style={{
                  width: '0.18em',
                  height: '0.18em',
                  backgroundColor: dotColor,
                }}
              />
            )}
          </span>
        </div>
      ))}
    </div>
  )
}
