import React, { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SiteContent } from '../data/content'
import { RouteId } from './Navbar'

interface ProcessSectionProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
}

const STEP_BULLETS: string[][] = [
  [
    'React, Next.js, TypeScript & Svelte interfaces',
    'Node.js, Firebase Auth & Cloud Firestore data layer',
    'REST API design, caching & cloud deployment',
  ],
  [
    'Three.js 3D scenes & Rapier rigid-body physics',
    'Tailwind CSS, Framer Motion & Lenis choreography',
    'Python scripting, performance tuning & Git workflow',
  ],
  [
    'Real-time multiplayer rooms & state synchronization',
    'NFC / RFID RF decoding (UID, ATQA, SAK, NDEF)',
    'AI agent skill standards & edge CDN pipelines',
  ],
  [
    'Native Kotlin Android apps & offline-first storage',
    'Custom input engines & multilingual keyboard logic',
    'Mobile-first admin UX & touch-optimized controls',
  ],
]

const STEP_IMAGES: { src: string; alt: string; label: string }[] = [
  {
    src: './assets/showcase/watch24bd.jpg',
    alt: 'Full Stack Development expertise',
    label: '01 · Full Stack',
  },
  {
    src: './assets/showcase/ismailai.jpg',
    alt: 'Core Skills expertise',
    label: '02 · Core Skills',
  },
  {
    src: './assets/hero/hero-04.jpg',
    alt: 'Systems and Features expertise',
    label: '03 · Systems & NFC',
  },
  {
    src: './assets/hero/hero-02.jpg',
    alt: 'App Development expertise',
    label: '04 · App Development',
  },
]

const CircleDot: React.FC<{ className?: string }> = ({ className = 'bg-[#c084fc]' }) => (
  <span
    className={`inline-block rounded-full align-baseline ml-[0.12em] shrink-0 ${className}`}
    style={{ width: '0.18em', height: '0.18em' }}
    aria-hidden="true"
  />
)

export const ProcessSection: React.FC<ProcessSectionProps> = ({ content, onNavigate }) => {
  const outerRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const [tipPct, setTipPct] = useState(0)
  const [activeIdx, setActiveIdx] = useState(0)

  const { scrollYProgress: entryProgress } = useScroll({
    target: outerRef,
    offset: ['start 95%', 'start 35%'],
  })
  const cardRiseY = useTransform(entryProgress, [0, 1], [56, 0])

  const { scrollYProgress: lineProgress } = useScroll({
    target: timelineRef,
    offset: ['start 62%', 'end 70%'],
  })

  const lineScale = useTransform(lineProgress, [0, 1], [0, 1])

  useEffect(() => {
    const unsub = lineScale.on('change', (v) => {
      const clamped = Math.min(1, Math.max(0, v))
      const pct = clamped * 100
      setTipPct(pct)
      const count = STEP_IMAGES.length
      // Active step flips cleanly as the line reaches its section band
      const nextIdx = Math.min(count - 1, Math.floor((pct / 100) * (count - 0.15)))
      setActiveIdx(nextIdx)
    })
    return () => unsub()
  }, [lineScale])

  const stepCount = content.process.steps.length

  return (
    <section
      id="process"
      ref={outerRef}
      className="relative bg-[#f9f9f9] pt-0 -mt-10 md:-mt-14 overflow-x-clip"
    >
      <motion.div
        style={{ y: cardRiseY }}
        className="relative bg-dark-grid text-[#f9f9f9] rounded-t-[42px] md:rounded-t-[56px] overflow-hidden"
      >
        <div className="max-w-[1180px] mx-auto px-6 md:px-12 pt-16 md:pt-24 pb-20 md:pb-24">
          {/* Header */}
          <div className="text-center max-w-[740px] mx-auto mb-16 md:mb-24">
            <p className="font-sans text-[12px] font-semibold tracking-[0.14em] uppercase text-[#c084fc] mb-4">
              {content.process.eyebrow.replace(/\.$/, '')}
            </p>

            <h2 className="font-display text-[36px] sm:text-[48px] md:text-[58px] leading-[1.06] tracking-[-0.035em] text-white">
              <span className="font-bold">What I build,</span>{' '}
              <span className="font-light text-white/95 inline-flex items-baseline">
                &amp; what backs it up
                <CircleDot />
              </span>
            </h2>

            <p className="mt-5 text-[16px] md:text-[17px] font-light leading-[1.65] text-white/75 max-w-[540px] mx-auto">
              {content.process.subtitle}
            </p>

            <button
              onClick={() => onNavigate('work')}
              className="font-sans mt-6 inline-flex items-center gap-2 text-[14.5px] font-medium text-[#c084fc] hover:text-white transition-colors cursor-pointer group"
            >
              <span>{content.process.link}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Alternating Left / Right Center-Timeline Rows */}
          <div ref={timelineRef} className="relative space-y-16 md:space-y-24">
            {/* Shared center vertical track */}
            <div
              className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-[28px] bottom-[28px] w-[2px] bg-white/14 rounded-full"
              aria-hidden="true"
            />
            {/* Scroll-drawn electric-purple center line */}
            <motion.div
              style={{ scaleY: lineScale, transformOrigin: '50% 0%' }}
              className="hidden lg:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-[28px] bottom-[28px] w-[2.5px] bg-gradient-to-b from-[#e9d5ff] via-[#a855f7] to-[#7c3aed] rounded-full"
              aria-hidden="true"
            />
            {/* Glowing comet tip strictly on center track */}
            <div
              className="hidden lg:block pointer-events-none absolute left-1/2 top-[28px] bottom-[28px] w-0"
              aria-hidden="true"
            >
              <div
                style={{ top: `${tipPct}%` }}
                className="absolute left-0 -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="w-4 h-4 rounded-full bg-[#f5e9ff] border-[2.5px] border-[#c084fc] shadow-[0_0_22px_7px_rgba(168,85,247,0.78)]" />
              </div>
            </div>

            {content.process.steps.map((step, i) => {
              const img = STEP_IMAGES[i]
              const bullets = STEP_BULLETS[i] || []
              const imageOnLeft = i % 2 === 0
              const isActive = i === activeIdx
              // Dot fills ONLY AFTER the comet line reaches/passes it (snap fill!)
              const nodeThreshold = stepCount > 1 ? (i / (stepCount - 1)) * 100 : 0
              const isReached = i === 0 ? tipPct >= 1 : tipPct >= nodeThreshold - 0.5

              const imageBlock = (
                <motion.div
                  initial={{ opacity: 0, x: imageOnLeft ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex ${imageOnLeft ? 'lg:justify-end lg:pr-14' : 'lg:justify-start lg:pl-14'}`}
                >
                  <div
                    className="relative w-full max-w-[400px] aspect-[16/10] rounded-[20px] overflow-hidden border border-white/12 bg-[#0b0514] shadow-[0_20px_46px_-20px_rgba(0,0,0,0.82)] transition-all duration-700 ease-out"
                    style={{
                      filter: isActive ? 'blur(0px)' : 'blur(6px)',
                      opacity: isActive ? 1 : 0.32,
                      transform: isActive ? 'scale(1)' : 'scale(0.95)',
                    }}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(0,0,0,0) 56%, rgba(0,0,0,0.72) 100%)',
                      }}
                    />
                    <span className="absolute bottom-3 left-4 font-sans text-[11px] font-medium tracking-[0.08em] uppercase text-white/90">
                      {img.label}
                    </span>
                  </div>
                </motion.div>
              )

              const textBlock = (
                <motion.div
                  initial={{ opacity: 0, x: imageOnLeft ? 36 : -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className={`pt-1 transition-all duration-700 ease-out ${
                    imageOnLeft
                      ? 'lg:pl-14 lg:text-left'
                      : 'lg:pr-14 lg:text-right flex flex-col lg:items-end'
                  }`}
                  style={{
                    filter: isActive ? 'blur(0px)' : 'blur(5px)',
                    opacity: isActive ? 1 : 0.32,
                  }}
                >
                  <span className="font-sans text-[12px] font-semibold tracking-[0.12em] text-[#c084fc] block mb-1.5">
                    {step.num}
                  </span>

                  <h3 className="font-display font-bold text-[26px] md:text-[32px] leading-[1.12] tracking-[-0.03em] text-white">
                    {step.title.replace(/\.$/, '')}
                    <CircleDot />
                  </h3>

                  <p className="mt-2.5 text-[15px] font-light leading-[1.64] text-white/80 max-w-[420px]">
                    {step.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {bullets.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 text-[14px] font-normal text-white/90 ${
                          imageOnLeft ? 'justify-start' : 'lg:flex-row-reverse justify-start'
                        }`}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#c084fc] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )

              return (
                <div
                  key={step.num}
                  className="relative grid grid-cols-1 lg:grid-cols-2 items-center gap-7 lg:gap-0"
                >
                  {/* Node circle: EMPTY outline until line reaches it, then snaps FULL with glow */}
                  <span
                    className={`hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 z-10 transition-all duration-150 ${
                      isReached
                        ? 'w-4 h-4 bg-[#c084fc] border-[#ffffff] shadow-[0_0_18px_rgba(192,132,252,0.95)] scale-110'
                        : 'w-3 h-3 bg-[#090314] border-white/40 scale-100'
                    }`}
                    aria-hidden="true"
                  />

                  {imageOnLeft ? (
                    <>
                      {imageBlock}
                      {textBlock}
                    </>
                  ) : (
                    <>
                      <div className="order-2 lg:order-1">{textBlock}</div>
                      <div className="order-1 lg:order-2">{imageBlock}</div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="h-12 md:h-16 bg-[#f9f9f9] rounded-t-[42px] md:rounded-t-[56px] -mb-px" />
      </motion.div>
    </section>
  )
}
