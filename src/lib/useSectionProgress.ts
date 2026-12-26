import { RefObject } from 'react'
import { useScroll, useTransform } from 'framer-motion'

type Offset = NonNullable<Parameters<typeof useScroll>[0]>['offset']

/**
 * Scroll progress of a section as a plain JS value.
 * Passing it through a function keeps framer-motion from handing opacity to a native
 * ScrollTimeline, which ignores these custom ranges and leaves elements stuck.
 */
export const useSectionProgress = (target: RefObject<HTMLElement | null>, offset: Offset) => {
  const { scrollYProgress } = useScroll({ target, offset })
  return useTransform(scrollYProgress, (v) => v)
}
