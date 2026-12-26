import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { SiteContent } from '../data/content'
import { SplitReveal } from './fx/SplitReveal'
import { Rise } from './fx/Warp'

interface FaqSectionProps {
  content: SiteContent
  customTitle?: string
  customItems?: { num: string; question: string; answer: string }[]
}

export const FaqSection: React.FC<FaqSectionProps> = ({ content, customTitle, customItems }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const items = customItems || content.faq.items

  return (
    <section id="faq" className="py-20 md:py-28 max-w-[1220px] mx-auto px-6 md:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-4">
            <span>{content.faq.eyebrow}</span>
          </div>
          <SplitReveal as="h2" className="font-display text-[38px] md:text-[54px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
            <span className="font-bold">{(customTitle || content.faq.title).split(' ')[0]}</span>{' '}
            <span className="font-light">
              {(customTitle || content.faq.title).split(' ').slice(1).join(' ')}
            </span>
          </SplitReveal>
          <p className="mt-5 text-[15.5px] leading-[1.6] text-[#000000] max-w-[360px]">
            {content.faq.subtitle}
          </p>
        </div>

        {/* Right Folder-Tab Accordion Stack */}
        <div className="lg:col-span-7 space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx
            return (
              <Rise key={item.num} delay={idx * 50} className="fq-shell">
                <div className="fq-pocket">
                  {/* Sliding Answer Card inside the Dark Folder Pocket */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, y: 12 }}
                        animate={{ height: 'auto', opacity: 1, y: 0 }}
                        exit={{ height: 0, opacity: 0, y: 8 }}
                        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden px-3 pb-3"
                      >
                        <div className="fq-answer-border">
                          <div className="bg-white rounded-[14px] p-5 sm:p-6">
                            <div className="flex items-center gap-2 mb-3">
                              <span className="font-display font-bold text-[15px] tracking-[-0.02em] text-[#000000] lowercase">
                                rafsan
                                <span
                                  className="inline-block rounded-full bg-[#9333ea] align-baseline ml-[0.06em]"
                                  style={{ width: '0.2em', height: '0.2em' }}
                                  aria-hidden="true"
                                />
                              </span>
                            </div>
                            <p className="text-[15.5px] leading-[1.6] text-[#3b3f3c]">
                              {item.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Curved Folder Tab Ear */}
                  <div className="relative flex items-end">
                    <div className="h-[16px] w-[145px] bg-[#f9f9f9] rounded-tr-[16px] relative z-10" />
                    <div
                      className="w-4 h-4 bg-[#f9f9f9] relative"
                      style={{
                        WebkitMaskImage:
                          'radial-gradient(circle 16px at 100% 0%, transparent 98%, #000 100%)',
                        maskImage:
                          'radial-gradient(circle 16px at 100% 0%, transparent 98%, #000 100%)',
                      }}
                    />
                  </div>

                  {/* Folder Front Question Row */}
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="fq-tab-front w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-4 sm:gap-6">
                      <span className="font-mono-label font-medium text-[22px] sm:text-[26px] tracking-[-0.03em] text-[#000000] shrink-0">
                        {item.num}
                      </span>
                      <span className="font-display font-medium text-[17px] sm:text-[20px] tracking-[-0.02em] text-[#000000] leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`w-11 h-11 rounded-full shrink-0 inline-flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? 'bg-[#9333ea] text-white rotate-0'
                          : 'bg-[#1c1c1c] text-white group-hover:bg-[#7c3aed]'
                      }`}
                    >
                      {isOpen ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                    </span>
                  </button>
                </div>
              </Rise>
            )
          })}
        </div>
      </div>
    </section>
  )
}
