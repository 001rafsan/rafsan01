import React, { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/scroll'
import { SplitReveal } from './SplitReveal'

const DELAY = 160
const STEP = 18
/** Matches the .rt-c transition */
const LETTER = 720

/**
 * Card title whose letters roll up out of a mask each time it comes into view.
 * It is split into letters only while that runs and is plain text otherwise: a long grid
 * with every title permanently split costs more per frame than everything else on the page.
 */
export const RollTitle: React.FC<{ children: string }> = ({ children: text }) => {
  const ref = useRef<HTMLHeadingElement>(null)
  const [state, setState] = useState<'wait' | 'split' | 'roll' | 'done'>(() =>
    prefersReducedMotion() ? 'done' : 'wait'
  )

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    const play = new IntersectionObserver(
      ([e]) => e.isIntersecting && setState((s) => (s === 'wait' ? 'split' : s)),
      { rootMargin: '0px 0px -8% 0px' }
    )
    // Rewinds only once it is completely off screen
    const reset = new IntersectionObserver(([e]) => !e.isIntersecting && setState('wait'))
    play.observe(el)
    reset.observe(el)
    return () => {
      play.disconnect()
      reset.disconnect()
    }
  }, [])

  useEffect(() => {
    if (state === 'split') {
      // One frame with the letters below the mask, so there is something to animate from
      let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => setState('roll'))))
      return () => cancelAnimationFrame(id)
    }
    if (state === 'roll') {
      const id = window.setTimeout(() => setState('done'), DELAY + text.length * STEP + LETTER + 60)
      return () => window.clearTimeout(id)
    }
  }, [state, text])

  const split = state === 'split' || state === 'roll'
  return (
    // Same letter widths split or whole, so nothing shifts when it switches back
    <h3 ref={ref} aria-label={text} style={{ fontKerning: 'none', opacity: state === 'wait' ? 0 : 1 }}>
      {split ? (
        <SplitReveal as="span" play={state === 'roll'} delay={DELAY} step={STEP}>
          {text}
        </SplitReveal>
      ) : (
        text
      )}
    </h3>
  )
}
