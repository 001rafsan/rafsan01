import React, { useMemo, useRef } from 'react'
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion'
import { Check, Clock, User } from 'lucide-react'
import { SiteContent } from '../data/content'

interface PostLaunchSectionProps {
  content: SiteContent
}

// 6 crisp avatars arranged inside the top funnel arc matching Image 4
const AVATARS = [
  { bg: '#fef08a', hair: '#27272a', skin: '#f3cfb3', shirt: '#1e293b', x: '26%', y: '18%' },
  { bg: '#f3f4f6', hair: '#18181b', skin: '#c68b59', shirt: '#334155', x: '37.5%', y: '8%' },
  { bg: '#e0f2fe', hair: '#3f3f46', skin: '#f2c9ac', shirt: '#005840', x: '51.5%', y: '20%' },
  { bg: '#ecfccb', hair: '#18181b', skin: '#9a653f', shirt: '#15803d', x: '62%', y: '10%' },
  { bg: '#f3f4f6', hair: '#52525b', skin: '#f5d2b8', shirt: '#064e3b', x: '73.5%', y: '19%' },
  { bg: '#f1f5f9', hair: '#27272a', skin: '#e6b89c', shirt: '#0f766e', x: '45%', y: '37%' },
]

const SPARK_DOTS = [
  { x: '33%', y: '44%', size: 6, delay: 0 },
  { x: '49%', y: '62%', size: 6, delay: 0.8 },
  { x: '60%', y: '34%', size: 5, delay: 1.5 },
]

interface RevealWordProps {
  word: string
  accent: boolean
  index: number
  total: number
  progress: MotionValue<number>
}

const RevealWord: React.FC<RevealWordProps> = ({ word, accent, index, total, progress }) => {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, end], [0, 1])

  return (
    <span className="relative inline-block mr-[0.26em]">
      <span className="text-[#d8d8d8]">{word}</span>
      <motion.span
        style={{ opacity }}
        className={`absolute inset-0 ${accent ? 'text-[#7c3aed]' : 'text-[#000000]'}`}
        aria-hidden="true"
      >
        {word}
      </motion.span>
    </span>
  )
}

export const PostLaunchSection: React.FC<PostLaunchSectionProps> = ({ content }) => {
  const revealRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: revealRef,
    offset: ['start 0.85', 'center 0.45'],
  })

  const words = useMemo(() => {
    const before = content.postLaunch.beforeHighlight
      .trim()
      .split(/\s+/)
      .map((w) => ({ w, accent: false }))
    const mid = content.postLaunch.highlight
      .trim()
      .split(/\s+/)
      .map((w) => ({ w, accent: true }))
    const after = content.postLaunch.afterHighlight
      .trim()
      .split(/\s+/)
      .map((w) => ({ w, accent: false }))
    return [...before, ...mid, ...after]
  }, [content.postLaunch])

  return (
    <section className="py-20 md:py-28 max-w-[1220px] mx-auto px-6 md:px-10">
      {/* Exact Word-by-Word Scroll-Scrubbed Statement (.rt) */}
      <div ref={revealRef} className="max-w-[840px] mx-auto text-center mb-16 md:mb-24 py-6">
        <p className="font-display font-medium text-[28px] sm:text-[38px] md:text-[46px] leading-[1.22] tracking-[-0.03em]">
          {words.map((item, idx) => (
            <RevealWord
              key={`${item.w}-${idx}`}
              word={item.w}
              accent={item.accent}
              index={idx}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>

      {/* 2-Column Asymmetric Cards Matching Image 4 Exactly */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.28fr_1fr] gap-6 md:gap-7 items-stretch">
        {/* LEFT: Rafsan Care — Clean White Card with Pinched Concave Green Grainy Ribbon */}
        <div className="al-card-clean flex flex-col justify-between overflow-hidden">
          {/* Top Visual Area: Full-bleed grainy green ribbon behind two deeply rounded white panels */}
          <div className="al-ribbon relative font-ui">
            {/* Top White Panel curving inward into the green ribbon (rounded-b-[40px]) */}
            <div className="relative z-10 bg-white rounded-b-[40px] pt-3 pb-4 px-6 sm:px-12 overflow-hidden">
              <div className="h-[112px] overflow-hidden relative">
                <div className="animate-care-flow flex flex-col gap-2.5">
                  {[...content.postLaunch.careBefore, ...content.postLaunch.careBefore].map(
                    (row, idx) => (
                      <div
                        key={`before-${idx}`}
                        className="mx-auto w-full max-w-[330px] px-4 py-2.5 rounded-2xl bg-white border border-[#f0f1ef] flex items-center gap-3 shadow-[0_2px_10px_rgba(0,0,0,0.025)]"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#e5e7eb] text-[#9ca3af] inline-flex items-center justify-center shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[13.5px] text-[#9ca3af] truncate">
                          {row.label} · {row.status}
                        </span>
                      </div>
                    )
                  )}
                </div>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-white/70 to-transparent" />
              </div>
            </div>

            {/* Pinched Center Grainy Purple Band with Clean Plus Jakarta Sans rafsan. */}
            <div className="relative z-10 h-[76px] flex items-center justify-center">
              <span className="font-display font-bold tracking-[-0.03em] text-[26px] text-white lowercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.28)]">
                rafsan
                <span
                  className="inline-block rounded-full bg-white align-baseline ml-[0.06em]"
                  style={{ width: '0.18em', height: '0.18em' }}
                  aria-hidden="true"
                />
              </span>
            </div>

            {/* Bottom White Panel curving inward out of the green ribbon (rounded-t-[40px]) */}
            <div className="relative z-10 bg-white rounded-t-[40px] pt-4 pb-2 px-6 sm:px-12 overflow-hidden">
              <div className="h-[114px] overflow-hidden relative">
                <div className="animate-care-flow flex flex-col gap-2.5">
                  {[...content.postLaunch.careAfter, ...content.postLaunch.careAfter].map(
                    (row, idx) => (
                      <div
                        key={`after-${idx}`}
                        className="mx-auto w-full max-w-[330px] px-4 py-2.5 rounded-2xl bg-white border border-[#edf0ec] flex items-center gap-3 shadow-[0_4px_14px_rgba(0,0,0,0.035)]"
                      >
                        <span className="w-6 h-6 rounded-full bg-[#9333ea] text-white inline-flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                        </span>
                        <span className="text-[13.5px] font-medium text-[#1c1c1c] truncate">
                          {row.label} ·{' '}
                          <span className="font-normal text-[#5e5e5e]">{row.status}</span>
                        </span>
                      </div>
                    )
                  )}
                </div>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent" />
              </div>
            </div>
          </div>

          {/* Bottom Card Copy */}
          <div className="bg-white p-7 sm:p-9 pt-4">
            <p className="font-mono-label text-[11.5px] tracking-[0.14em] uppercase text-[#6d28d9] mb-3">
              {content.postLaunch.careEyebrow}
            </p>
            <h3 className="font-display font-bold text-[32px] sm:text-[38px] leading-[1.06] tracking-[-0.03em] text-[#000000]">
              {content.postLaunch.careTitle}
            </h3>
            <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#000000] max-w-[440px]">
              {content.postLaunch.careBody}
            </p>

            <div className="mt-6 flex flex-wrap gap-2 font-ui">
              {content.postLaunch.carePills.map((pill) => (
                <span
                  key={pill}
                  className="px-3.5 py-1.5 rounded-full bg-[#f3f4f2] border border-[#e6e8e4] text-[12.5px] font-medium text-[#3b3f3c]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Marketing Strategy — Clean White Card with Animated Neon-Lime Comet Edge */}
        <div className="al-card-comet flex">
          <div className="bg-white rounded-[27.5px] w-full flex flex-col justify-between overflow-hidden">
            {/* Top Funnel & Lead Toast Visual */}
            <div className="relative h-[320px] bg-white overflow-hidden flex flex-col items-center justify-end pb-4 font-ui">
              {/* Soft Curved Funnel SVG */}
              <svg
                viewBox="0 0 420 270"
                className="absolute inset-0 w-full h-full pointer-events-none"
                preserveAspectRatio="xMidYMin slice"
              >
                <defs>
                  <linearGradient id="funnelGradClean" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#efefef" stopOpacity="0.92" />
                    <stop offset="100%" stopColor="#e5e7e4" stopOpacity="0.45" />
                  </linearGradient>
                </defs>
                <path
                  d="M 48 0 C 78 122, 168 145, 180 202 L 240 202 C 252 145, 342 122, 372 0 Z"
                  fill="url(#funnelGradClean)"
                />
              </svg>

              {/* Floating Subtle Green Particles inside Funnel */}
              {SPARK_DOTS.map((dot, idx) => (
                <motion.span
                  key={idx}
                  animate={{ y: [0, 14, 0], opacity: [0.35, 0.9, 0.35] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: dot.delay,
                  }}
                  style={{
                    left: dot.x,
                    top: dot.y,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                  }}
                  className="absolute rounded-full bg-[#a855f7] pointer-events-none"
                />
              ))}

              {/* Floating Avatars Inside Funnel */}
              {AVATARS.map((av, idx) => (
                <motion.div
                  key={idx}
                  animate={{ y: [0, 6, 0] }}
                  transition={{
                    duration: 3.2 + idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.25,
                  }}
                  style={{ left: av.x, top: av.y, backgroundColor: av.bg }}
                  className="absolute -translate-x-1/2 w-10 h-10 rounded-full border-2 border-white shadow-[0_6px_14px_rgba(0,0,0,0.09)] flex items-center justify-center overflow-hidden"
                >
                  <svg viewBox="0 0 36 36" className="w-full h-full">
                    <circle cx="18" cy="14" r="6" fill={av.skin} />
                    <path d="M12 13C12 9 24 9 24 13C24 11 12 11 12 13Z" fill={av.hair} />
                    <path d="M8 34C9 25 27 25 28 34Z" fill={av.shirt} />
                  </svg>
                </motion.div>
              ))}

              {/* Glowing Purple 3D Orb (no 4-petal logo) */}
              <div className="relative z-10 w-[64px] h-[64px] rounded-full bg-gradient-to-b from-[#d8b4fe] via-[#9333ea] to-[#4c1d95] shadow-[0_14px_30px_rgba(124,58,237,0.45)] flex items-center justify-center mb-3.5 border border-white/50">
                <span className="w-5 h-5 rounded-full bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.85)]" />
              </div>

              {/* Lead Notification Toasts */}
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="px-4 py-1.5 rounded-full bg-white border border-[#e6e8e4] shadow-[0_4px_12px_rgba(0,0,0,0.05)] inline-flex items-center gap-2 text-[12.5px] font-medium text-[#1c1c1c]"
                >
                  <User className="w-3.5 h-3.5 text-[#7c3aed]" />
                  <span>{content.postLaunch.newLead}</span>
                </motion.div>
                <div className="px-3.5 py-1 rounded-full bg-white/80 border border-[#eff1ee] inline-flex items-center gap-2 text-[11.5px] text-[#8a8e8b] scale-95 opacity-80">
                  <User className="w-3 h-3 text-[#a855f7]" />
                  <span>{content.postLaunch.newLead}</span>
                </div>
              </div>
            </div>

            {/* Bottom Card Copy */}
            <div className="p-7 sm:p-9 pt-4 flex-1 flex flex-col justify-between bg-white">
              <div>
                <span className="font-ui inline-block px-3.5 py-1 rounded-full bg-[#f5f6f4] border border-[#e6e8e4] text-[12px] font-medium text-[#4f5350] mb-4">
                  {content.postLaunch.marketingEyebrow}
                </span>
                <h3 className="font-display font-bold text-[30px] sm:text-[34px] leading-[1.08] tracking-[-0.03em] text-[#000000]">
                  {content.postLaunch.marketingTitle.replace(/\.$/, '')}
                  <span
                    className="inline-block rounded-full bg-[#9333ea] align-baseline ml-[0.08em]"
                    style={{ width: '0.18em', height: '0.18em' }}
                    aria-hidden="true"
                  />
                </h3>
                <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[#000000]">
                  {content.postLaunch.marketingBody}
                </p>
              </div>

              <p className="mt-8 text-[14px] text-[#000000]">{content.postLaunch.marketingNote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
