import React, { useState } from 'react'
import { ArrowRight, Calendar, CheckCircle2, MessageCircle } from 'lucide-react'
import { SiteContent } from '../data/content'
import { SplitReveal } from './fx/SplitReveal'

interface ContactPageProps {
  content: SiteContent
}

export const ContactPage: React.FC<ContactPageProps> = ({ content }) => {
  const [submitted, setSubmitted] = useState(false)
  const [preferred, setPreferred] = useState<'Email' | 'WhatsApp'>('Email')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="pt-20 md:pt-24 pb-24 max-w-[1160px] mx-auto px-6 md:px-10">
      <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-4">
        <span>{content.contactPage.eyebrow}</span>
      </div>

      <SplitReveal as="h1" className="font-display font-medium text-[40px] md:text-[62px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
        {content.contactPage.title}
      </SplitReveal>
      <p className="mt-4 text-[17px] leading-[1.65] text-[#5e5e5e] max-w-[560px]">
        {content.contactPage.subtitle}
      </p>

      {/* Contact Options */}
      <div id="contact-options" className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 scroll-mt-28">
        <div className="bg-[#141414] text-white rounded-[28px] p-8 flex flex-col justify-between">
          <div>
            <span className="w-11 h-11 rounded-2xl bg-[#9333ea] text-white inline-flex items-center justify-center mb-5">
              <Calendar className="w-5 h-5" />
            </span>
            <h2 className="font-display font-medium text-[26px] tracking-[-0.025em]">
              {content.contactPage.callTitle}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#a8aba9]">
              {content.contactPage.callDesc}
            </p>
          </div>
          <a
            href="#contact-form"
            className="font-ui mt-7 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#c084fc] hover:text-[#e9d5ff]"
          >
            <span>{content.contactPage.callBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="bg-white rounded-[28px] border border-[#e4e6e3] p-8 flex flex-col justify-between">
          <div>
            <span className="w-11 h-11 rounded-2xl bg-[#f3e8ff] text-[#7c3aed] inline-flex items-center justify-center mb-5">
              <MessageCircle className="w-5 h-5" />
            </span>
            <h2 className="font-display font-medium text-[26px] tracking-[-0.025em] text-[#000000]">
              {content.contactPage.whatsappTitle}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.6] text-[#5e5e5e]">
              {content.contactPage.whatsappDesc}
            </p>
          </div>
          <a
            href="https://wa.me/8801755024449"
            target="_blank"
            rel="noreferrer"
            className="font-ui mt-7 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#6d28d9] hover:text-[#4c1d95]"
          >
            <span>{content.contactPage.whatsappBtn} (01755024449)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Direct Email / Phone Bar */}
      <div className="mt-5 flex flex-wrap items-center gap-6 text-[14.5px] font-ui text-[#3b3f3c]">
        <a
          href="mailto:towfiqul30@gmail.com"
          className="hover:text-[#7c3aed] font-medium underline underline-offset-4"
        >
          towfiqul30@gmail.com
        </a>
        <a
          href="tel:+8801755024449"
          className="hover:text-[#7c3aed] font-medium underline underline-offset-4"
        >
          +880 1755-024449
        </a>
      </div>

      {/* Contact Form */}
      <div
        id="contact-form"
        className="mt-12 bg-white rounded-[32px] border border-[#e4e6e3] p-7 sm:p-11 scroll-mt-28 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.08)]"
      >
        <h2 className="font-display font-medium text-[28px] md:text-[34px] tracking-[-0.03em] text-[#000000] mb-8">
          {content.contactPage.formTitle}
        </h2>

        {submitted ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="w-14 h-14 text-[#7c3aed] mx-auto mb-4" />
            <h3 className="font-display font-medium text-[28px] text-[#000000]">
              {content.contactPage.sentTitle}
            </h3>
            <p className="mt-2 text-[16px] text-[#5e5e5e] max-w-md mx-auto">
              {content.contactPage.sentBody}
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="font-ui mt-6 px-5 py-2.5 rounded-full bg-[#1c1c1c] text-white text-[14px] font-medium cursor-pointer"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 font-ui">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[13.5px] font-medium text-[#000000] mb-2">
                  {content.contactPage.nameLabel}
                </label>
                <input
                  required
                  type="text"
                  className="w-full h-12 px-4 rounded-xl bg-[#f9f9f9] border border-[#dfe1de] focus:border-[#7c3aed] focus:outline-none text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[13.5px] font-medium text-[#000000] mb-2">
                  {content.contactPage.emailLabel}
                </label>
                <input
                  required
                  type="email"
                  className="w-full h-12 px-4 rounded-xl bg-[#f9f9f9] border border-[#dfe1de] focus:border-[#7c3aed] focus:outline-none text-[15px]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[13.5px] font-medium text-[#000000] mb-2">
                  {content.contactPage.companyLabel}
                </label>
                <input
                  required
                  type="text"
                  className="w-full h-12 px-4 rounded-xl bg-[#f9f9f9] border border-[#dfe1de] focus:border-[#7c3aed] focus:outline-none text-[15px]"
                />
              </div>
              <div>
                <label className="block text-[13.5px] font-medium text-[#000000] mb-2">
                  {content.contactPage.typeLabel}
                </label>
                <select
                  required
                  defaultValue=""
                  className="w-full h-12 px-4 rounded-xl bg-[#f9f9f9] border border-[#dfe1de] focus:border-[#7c3aed] focus:outline-none text-[15px]"
                >
                  <option value="" disabled>
                    {content.contactPage.typePlaceholder}
                  </option>
                  {content.contactPage.types.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[13.5px] font-medium text-[#000000] mb-2">
                {content.contactPage.messageLabel}
              </label>
              <textarea
                required
                rows={4}
                placeholder={content.contactPage.messagePlaceholder}
                className="w-full p-4 rounded-xl bg-[#f9f9f9] border border-[#dfe1de] focus:border-[#7c3aed] focus:outline-none text-[15px]"
              />
            </div>

            <div>
              <span className="block text-[13.5px] font-medium text-[#000000] mb-2.5">
                {content.contactPage.preferredLabel}
              </span>
              <div className="flex items-center gap-3">
                {(['Email', 'WhatsApp'] as const).map((opt) => (
                  <button
                    type="button"
                    key={opt}
                    onClick={() => setPreferred(opt)}
                    className={`px-4 py-2 rounded-full text-[13.5px] font-medium border cursor-pointer transition-colors ${
                      preferred === opt
                        ? 'bg-[#7c3aed] text-white border-[#7c3aed]'
                        : 'bg-[#f9f9f9] text-[#5e5e5e] border-[#dfe1de]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input required type="checkbox" className="mt-1 w-4 h-4 accent-[#7c3aed]" />
              <span className="text-[13.5px] text-[#5e5e5e] leading-relaxed">
                {content.contactPage.consent}
              </span>
            </label>

            <button type="submit" className="lime-cta-group cursor-pointer">
              <span className="lime-cta-pill px-7 h-[52px] inline-flex items-center text-[15px]">
                {content.contactPage.submit}
              </span>
              <span className="lime-cta-circle w-[52px] h-[52px]">
                <ArrowRight className="w-[18px] h-[18px] stroke-[2.2]" />
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
