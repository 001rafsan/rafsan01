import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, MessageSquare, X } from 'lucide-react'
import { SiteContent } from '../data/content'
import { RouteId } from './Navbar'

interface ChatWidgetProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ content, onNavigate }) => {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-[310px] sm:w-[340px] bg-white rounded-3xl border border-[#e4e6e3] shadow-[0_24px_60px_-14px_rgba(0,0,0,0.3)] overflow-hidden"
          >
            <div className="bg-[#1c1c1c] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#9333ea]/25 border border-[#c084fc]/40 inline-flex items-center justify-center font-display font-bold text-[13px] text-white lowercase">
                  r
                  <span
                    className="inline-block rounded-full bg-[#c084fc] ml-[0.08em] translate-y-[0.18em]"
                    style={{ width: '0.24em', height: '0.24em' }}
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-[14px] font-semibold leading-tight">{content.chat.title}</p>
                  <p className="text-[11px] text-[#a3a3a3]">Rafsan Studio</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="w-7 h-7 rounded-full hover:bg-white/10 inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5">
              <p className="text-[14px] leading-[1.6] text-[#4b4f4c]">{content.chat.body}</p>

              <div className="mt-4 flex flex-col gap-2 font-ui">
                <button
                  onClick={() => {
                    setOpen(false)
                    onNavigate('contact', 'contact-options')
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#9333ea] to-[#a855f7] hover:brightness-110 text-white font-semibold text-[13.5px] inline-flex items-center justify-between cursor-pointer transition-all"
                >
                  <span>{content.chat.bookCall}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setOpen(false)
                    onNavigate('contact', 'contact-form')
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#f4f5f3] hover:bg-[#e8eae6] text-[#1c1c1c] font-medium text-[13.5px] inline-flex items-center justify-between cursor-pointer transition-colors"
                >
                  <span>{content.chat.sendMessage}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={content.chat.label}
        className="w-14 h-14 rounded-full bg-[#1c1c1c] text-white border border-[#c084fc]/30 shadow-[0_12px_30px_rgba(0,0,0,0.32)] hover:scale-105 hover:bg-[#7c3aed] transition-all duration-300 inline-flex items-center justify-center cursor-pointer"
      >
        {open ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>
    </div>
  )
}
