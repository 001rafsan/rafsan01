import React, { useRef, useState } from 'react'
import { motion, AnimatePresence, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useSectionProgress } from '../lib/useSectionProgress'
import { ProjectItem, SiteContent } from '../data/content'
import { GITHUB_PROJECTS } from '../data/githubProjects'

interface TestimonialsSectionProps {
  content: SiteContent
  onSelectProject: (project: ProjectItem) => void
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  content,
  onSelectProject,
}) => {
  const [activeIdx] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)

  const smooth = useSectionProgress(trackRef, ['start 0.25', 'end end'])

  // Cubic ease-out expansion across 0..0.75 of the sticky track: compact 120x120 quote pill -> full 1200px dark card
  const clipPath = useTransform(smooth, (p) => {
    const t = Math.min(1, Math.max(0, p / 0.72))
    const e = 1 - Math.pow(1 - t, 3)
    const insetY = (1 - e) * 39
    const insetX = (1 - e) * 44
    const rad = 24 + e * 16
    return `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${rad.toFixed(1)}px)`
  })

  const centerQuoteOpacity = useTransform(smooth, [0, 0.28, 0.55], [1, 0.85, 0])
  const centerQuoteScale = useTransform(smooth, [0, 0.55], [1, 1.35])
  const contentOpacity = useTransform(smooth, [0.46, 0.78], [0, 1])
  const contentY = useTransform(smooth, [0.46, 0.78], [24, 0])

  const active = content.testimonials.items[activeIdx] || content.testimonials.items[0]

  const handleProjectClick = () => {
    if (!active.projectSlug) return
    const found =
      GITHUB_PROJECTS.find((p) => p.slug === active.projectSlug) ||
      content.work.projects.find((p) => p.slug === active.projectSlug)
    if (found) onSelectProject(found)
  }

  return (
    <section ref={trackRef} className="relative h-[150vh] md:h-[180vh] bg-[#f9f9f9]">
      <div className="sticky top-0 h-[100svh] flex items-center justify-center px-4 md:px-10 pt-20 pb-6">
        <motion.div
          style={{ clipPath }}
          className="relative w-full max-w-[1200px] min-h-[540px] md:min-h-[600px] bg-testimonials-grid text-[#f9f9f9] px-6 sm:px-12 md:px-20 py-14 sm:py-20 flex items-center justify-center shadow-[0_32px_80px_-24px_rgba(0,0,0,0.45)] overflow-hidden"
        >
          {/* Centered Electric-Purple Quote Mark visible while card is compact */}
          <motion.span
            style={{ opacity: centerQuoteOpacity, scale: centerQuoteScale }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center font-display font-bold text-[72px] text-[#c084fc] select-none"
            aria-hidden="true"
          >
            “
          </motion.span>

          {/* Revealed Testimonial Content */}
          <motion.div
            style={{ opacity: contentOpacity, y: contentY }}
            className="text-center w-full"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.16em] uppercase text-[#c084fc] mb-10">
              <span>{content.testimonials.eyebrow}</span>
            </div>

            {/* Quote */}
            <div className="relative max-w-[820px] mx-auto min-h-[168px] flex items-center justify-center">
              <span
                className="hidden sm:block absolute -top-6 -left-6 font-display text-[68px] leading-none text-white/15 select-none"
                aria-hidden="true"
              >
                “
              </span>

              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-normal text-[22px] sm:text-[30px] md:text-[36px] leading-[1.3] tracking-[-0.025em] text-white"
                >
                  {active.quote}
                </motion.blockquote>
              </AnimatePresence>

              <span
                className="hidden sm:block absolute -bottom-10 -right-6 font-display text-[68px] leading-none text-white/15 select-none"
                aria-hidden="true"
              >
                ”
              </span>
            </div>

            {/* Role */}
            <p className="mt-7 font-mono-label text-[11.5px] tracking-[0.16em] uppercase text-[#a1a1a1]">
              {active.role}
            </p>

            {/* Single Watch24BD Team Badge */}
            <div className="mt-8 flex items-center justify-center font-ui">
              <div className="rounded-full bg-white text-[#1c1c1c] pl-1.5 pr-5 py-1.5 gap-2.5 shadow-lg inline-flex items-center">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="w-8 h-8 rounded-full object-cover bg-[#1c1c1c]"
                />
                <span className="text-[13.5px] font-medium whitespace-nowrap">
                  {active.name}
                </span>
              </div>
            </div>

            {/* View Project Link */}
            {active.projectSlug && (
              <div className="mt-6">
                <button
                  onClick={handleProjectClick}
                  className="font-ui inline-flex items-center gap-2 text-[14px] font-medium text-[#c084fc] hover:text-[#e9d5ff] transition-colors cursor-pointer group"
                >
                  <span>{content.testimonials.viewProject}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
