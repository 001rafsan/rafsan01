import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { SiteContent } from '../data/content'
import { FounderLanyardBadge } from './FounderLanyardBadge'
import { RouteId } from './Navbar'

interface FounderSectionProps {
  content: SiteContent
  onNavigate: (route: RouteId, anchor?: string) => void
}

export const TOOLS_LIST = [
  { name: 'React', color: '#00b4d8' },
  { name: 'Next.js', color: '#111111' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'Node.js', color: '#5FA04E' },
  { name: 'Figma', color: '#A259FF' },
  { name: 'Framer', color: '#0055FF' },
  { name: 'Webflow', color: '#146EF5' },
  { name: 'WordPress', color: '#21759B' },
]

export const ToolSvg: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <circle cx="16" cy="16" r="2.6" fill="currentColor" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" fill="none" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" fill="none" stroke="currentColor" strokeWidth="1.7" transform="rotate(120 16 16)" />
        </svg>
      )
    case 'Next.js':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <circle cx="16" cy="16" r="12" fill="currentColor" />
          <path d="M11.5 21.5V10.5L22 23.5" stroke="#fff" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="20.5" y1="10.5" x2="20.5" y2="17" stroke="#fff" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      )
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <path
            d="M16 9c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.8-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6.1 2.8 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.8 2.4-4.6 2-1-.2-1.7-1-2.5-1.8C20.8 10.5 19.3 9 16 9zm-6.6 7.8c-3.5 0-5.7 1.7-6.6 5.2 1.3-1.7 2.8-2.4 4.6-2 1 .2 1.7 1 2.5 1.8 1.3 1.3 2.8 2.8 6.1 2.8 3.5 0 5.7-1.7 6.6-5.2-1.3 1.7-2.8 2.4-4.6 2-1-.2-1.7-1-2.5-1.8-1.3-1.3-2.8-2.8-6.1-2.8z"
            fill="currentColor"
          />
        </svg>
      )
    case 'Node.js':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <path
            d="M16 4L27 10.3V21.7L16 28L5 21.7V10.3L16 4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <text x="16" y="20" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor">
            JS
          </text>
        </svg>
      )
    case 'Figma':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <path d="M12.5 5h3.5v7h-3.5a3.5 3.5 0 1 1 0-7z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M16 5h3.5a3.5 3.5 0 1 1 0 7H16V5z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12.5 12h3.5v7h-3.5a3.5 3.5 0 1 1 0-7z" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="19.5" cy="15.5" r="3.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12.5 19H16v3.5a3.5 3.5 0 1 1-3.5-3.5z" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    case 'Framer':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <path d="M9 5h14v7h-7l-7-7zm0 7h7l7 7H9v-7zm0 7h7v7l-7-7z" fill="currentColor" />
        </svg>
      )
    case 'Webflow':
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <path
            d="M27 10.5L21.5 23h-4.7l2.2-6.2h-.1C17.2 19.6 14.5 21.8 10.5 23v-4.7s2.7-.2 4.3-2h-4.3V10.5h5.8v4.6h.1l2.4-4.6h4.4v4.6h.1l2.4-4.6H27z"
            fill="currentColor"
          />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 32 32" className="w-8 h-8">
          <circle cx="16" cy="16" r="11.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="16" y="20.5" textAnchor="middle" fontSize="13" fontWeight="700" fill="currentColor">
            W
          </text>
        </svg>
      )
  }
}

export const FounderSection: React.FC<FounderSectionProps> = ({ content, onNavigate }) => {
  return (
    <section className="relative bg-[#f9f9f9] pt-8 md:pt-12 pb-20 md:pb-28 overflow-hidden -mt-px">
      {/* Founder Two-Column Grid */}
      <div className="max-w-[1220px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Founder Bio */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            {/* Available Pill */}
            <div className="font-ui inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#e4e6e3] shadow-[0_6px_18px_-10px_rgba(28,28,28,0.18)] mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9333ea] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#7c3aed]" />
              </span>
              <span className="text-[13px] font-medium text-[#6d28d9]">
                {content.founder.available}
              </span>
            </div>

            <h2 className="font-display text-[38px] md:text-[54px] leading-[1.08] tracking-[-0.035em] text-[#000000]">
              <span className="block font-light">{content.founder.hello}</span>
              <span className="block mt-1 font-bold">
                {content.founder.imName.split('Rafsan')[0]}
                <span className="rw-hl-light rw-grad-light font-bold">
                  Rafsan
                  <span
                    className="inline-block rounded-full bg-[#9333ea] align-baseline ml-[0.06em]"
                    style={{ width: '0.18em', height: '0.18em' }}
                    aria-hidden="true"
                  />
                </span>
              </span>
            </h2>

            <p className="mt-4 text-[19px] md:text-[22px] font-normal text-[#000000] tracking-[-0.015em]">
              {content.founder.role}
            </p>

            <p className="mt-5 text-[16px] leading-[1.68] text-[#000000] max-w-[520px]">
              {content.founder.bio}
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                onClick={() => onNavigate('contact', 'contact-options')}
                className="lime-cta-group cursor-pointer"
              >
                <span className="lime-cta-pill px-6 h-[48px] inline-flex items-center text-[14.5px]">
                  {content.founder.bookCall}
                </span>
                <span className="lime-cta-circle w-[48px] h-[48px]">
                  <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                </span>
              </button>

              <button
                onClick={() => onNavigate('about')}
                className="font-ui inline-flex items-center gap-2 text-[14.5px] font-medium text-[#1c1c1c] hover:text-[#7c3aed] transition-colors cursor-pointer group"
              >
                <span>{content.founder.moreAbout}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: Clean Interactive 3D Pure-Black Studio Pass Card (no hanging ribbon/strap) */}
          <div className="lg:col-span-5 flex justify-center">
            <FounderLanyardBadge />
          </div>
        </div>

        {/* Tools We Use Marquee */}
        <div className="mt-20 md:mt-24">
          <p className="font-mono-label text-[11.5px] tracking-[0.14em] uppercase text-[#5e5e5e] mb-6">
            {content.founder.toolsLabel}
          </p>

          <div className="relative overflow-hidden hero-strip-mask py-3">
            <div className="animate-marquee-slow gap-4">
              {[...TOOLS_LIST, ...TOOLS_LIST, ...TOOLS_LIST].map((tool, i) => (
                <div
                  key={`${tool.name}-${i}`}
                  title={tool.name}
                  className="group w-[72px] h-[72px] shrink-0 rounded-[18px] bg-white border border-[#eceee9] shadow-[0_4px_14px_-6px_rgba(0,0,0,0.06)] flex items-center justify-center text-[#8e928f] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_26px_-10px_rgba(124,58,237,0.22)]"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = tool.color
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#8e928f'
                  }}
                >
                  <ToolSvg name={tool.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
