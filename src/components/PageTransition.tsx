import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StripWord } from './StripWord'

interface PageTransitionProps {
  active: boolean
  label: string
  /** Going back: the curtain falls from the top instead of rising from the bottom */
  reverse?: boolean
  onMidpoint: () => void
  onComplete: () => void
}

/**
 * Cuberto-style full-screen curved curtain page transition
 * paired with OVRA vertical strip-masked giant lowercase word.
 */
export const PageTransition: React.FC<PageTransitionProps> = ({
  active,
  label,
  reverse = false,
  onMidpoint,
  onComplete,
}) => {
  const [stripMode, setStripMode] = useState<'in' | 'out' | 'idle'>('idle')
  const [phase, setPhase] = useState<'cover' | 'reveal' | 'hidden'>('hidden')

  useEffect(() => {
    if (!active) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      onMidpoint()
      onComplete()
      return
    }

    setPhase('cover')
    setStripMode('in')

    // Swap page underneath once curtain fully covers viewport
    const midTimer = window.setTimeout(() => {
      onMidpoint()
    }, 560)

    // Exit word strips upward just before curtain sweeps away
    const wordOutTimer = window.setTimeout(() => {
      setStripMode('out')
    }, 860)

    // Sweep curtain upward to reveal the new page (Cuberto curve)
    const revealTimer = window.setTimeout(() => {
      setPhase('reveal')
    }, 1020)

    // Finish & unmount transition overlay
    const doneTimer = window.setTimeout(() => {
      setPhase('hidden')
      setStripMode('idle')
      onComplete()
    }, 1680)

    return () => {
      window.clearTimeout(midTimer)
      window.clearTimeout(wordOutTimer)
      window.clearTimeout(revealTimer)
      window.clearTimeout(doneTimer)
    }
  }, [active, label])

  return (
    <AnimatePresence>
      {phase !== 'hidden' && (
        <motion.div
          key="cuberto-curtain"
          initial={
            reverse
              ? { y: '-100%', borderBottomLeftRadius: '48px', borderBottomRightRadius: '48px' }
              : { y: '100%', borderTopLeftRadius: '48px', borderTopRightRadius: '48px' }
          }
          animate={
            phase === 'cover'
              ? reverse
                ? { y: '0%', borderBottomLeftRadius: '0px', borderBottomRightRadius: '0px' }
                : { y: '0%', borderTopLeftRadius: '0px', borderTopRightRadius: '0px' }
              : reverse
                ? { y: '100%', borderTopLeftRadius: '48px', borderTopRightRadius: '48px' }
                : { y: '-100%', borderBottomLeftRadius: '48px', borderBottomRightRadius: '48px' }
          }
          exit={{ opacity: 0 }}
          transition={{
            duration: phase === 'cover' ? 0.56 : 0.64,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[120] bg-[#000000] flex items-center justify-center overflow-hidden pointer-events-auto"
          data-curtain="true"
          aria-hidden="true"
        >
          {/* Subtle top/bottom Electric-Purple hairline glow on curtain edge */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
            style={{
              background:
                'linear-gradient(90deg, transparent 10%, rgba(168,85,247,0.8) 50%, transparent 90%)',
            }}
          />

          {/* Ambient soft radial purple aura */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.35) 0%, transparent 58%)',
            }}
          />

          {/* OVRA Vertical Strip-Masked Page Title */}
          <div className="relative z-10 text-[clamp(48px,11vw,138px)] text-white leading-none px-4">
            <StripWord
              word={label}
              mode={stripMode}
              direction={reverse ? 'down' : 'up'}
              baseDelay={140}
              dotColor="#c084fc"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
