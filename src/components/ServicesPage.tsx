import React from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { Locale, SiteContent } from '../data/content'
import { SplitReveal } from './fx/SplitReveal'
import { RouteId } from './Navbar'
import { ServicesSection } from './ServicesSection'
import { PostLaunchSection } from './PostLaunchSection'
import { FaqSection } from './FaqSection'

interface ServicesPageProps {
  content: SiteContent
  locale: Locale
  onNavigate: (route: RouteId, anchor?: string) => void
}

const INCLUDED_EN = [
  'Product discovery and a clear roadmap',
  'UX: user flows, wireframes, prototype',
  'UI design and brand identity',
  'Design system for future growth',
  'Website or app development',
  'CMS so you can edit your content',
  'AI chatbot that answers your customers',
  'SEO setup: keywords, content, structure',
  'Speed optimisation',
  'SSL, security and backups',
  'Hosting and domain setup',
  'Launch checklist and support after launch',
]

const INCLUDED_FR = [
  'Découverte produit et roadmap claire',
  'UX : parcours, wireframes, prototype',
  'Design UI et identité de marque',
  'Design system évolutif',
  'Développement site web ou application',
  'CMS pour modifier votre contenu',
  'Chatbot IA pour répondre à vos clients',
  'SEO : mots-clés, contenu, structure',
  'Optimisation de la vitesse',
  'SSL, sécurité et sauvegardes',
  'Hébergement et nom de domaine',
  'Checklist de lancement et support',
]

const TOGETHER_STEPS_EN = [
  { num: '01', title: 'Free call', desc: 'We listen to your idea and your goals. No commitment.' },
  { num: '02', title: 'Proposal', desc: 'A clear scope, timeline and quote for your project.' },
  {
    num: '03',
    title: 'Build',
    desc: 'Strategy, UX, UI, development, SEO and security, with regular check-ins.',
  },
  { num: '04', title: 'Launch', desc: 'We put your product live and check everything works.' },
  { num: '05', title: 'Care', desc: 'Hosting, updates and support, by the same team.' },
]

const TOGETHER_STEPS_FR = [
  { num: '01', title: 'Appel gratuit', desc: 'Nous écoutons votre idée et vos objectifs. Sans engagement.' },
  { num: '02', title: 'Proposition', desc: 'Un périmètre, un planning et un devis clairs.' },
  {
    num: '03',
    title: 'Création',
    desc: 'Stratégie, UX, UI, développement, SEO et sécurité, avec des points réguliers.',
  },
  { num: '04', title: 'Lancement', desc: 'Mise en ligne complète et vérifications sur chaque appareil.' },
  { num: '05', title: 'Suivi', desc: 'Hébergement, mises à jour et support par la même équipe.' },
]

const SERVICES_FAQ_EN = [
  {
    num: '01',
    question: 'Can I hire you for only one stage?',
    answer:
      'We build products from A to Z, so every project goes through the full process. This keeps quality and responsibility in one place.',
  },
  {
    num: '02',
    question: 'How much does a project cost?',
    answer: 'Every project is custom. You get a clear quote after the free discovery call.',
  },
  {
    num: '03',
    question: 'How long does a project take?',
    answer: 'It depends on the scope. You get a clear timeline in the proposal.',
  },
  {
    num: '04',
    question: 'Is the AI chatbot included?',
    answer: 'Yes, we add an AI chatbot that answers your customers and books appointments.',
  },
  {
    num: '05',
    question: 'Do you offer marketing?',
    answer:
      'We offer optional, paid marketing strategy sessions: a plan for your product, not ads management.',
  },
]

const SERVICES_FAQ_FR = [
  {
    num: '01',
    question: 'Puis-je vous engager pour une seule étape ?',
    answer:
      'Nous construisons des produits de A à Z afin que la qualité et la responsabilité restent dans une seule équipe.',
  },
  {
    num: '02',
    question: 'Combien coûte un projet ?',
    answer: 'Chaque projet est sur mesure. Vous recevez un devis clair après l’appel découverte gratuit.',
  },
  {
    num: '03',
    question: 'Combien de temps dure un projet ?',
    answer: 'Cela dépend du périmètre. Un planning précis figure dans notre proposition.',
  },
  {
    num: '04',
    question: 'Le chatbot IA est-il inclus ?',
    answer: 'Oui, nous intégrons un chatbot IA qui répond à vos clients et réserve des rendez-vous.',
  },
  {
    num: '05',
    question: 'Proposez-vous du marketing ?',
    answer:
      'Nous proposons des sessions stratégiques marketing en option : un plan sur mesure, pas de gestion publicitaire.',
  },
]

export const ServicesPage: React.FC<ServicesPageProps> = ({ content, locale, onNavigate }) => {
  const isFr = locale === 'fr'
  const included = isFr ? INCLUDED_FR : INCLUDED_EN
  const steps = isFr ? TOGETHER_STEPS_FR : TOGETHER_STEPS_EN
  const faqItems = isFr ? SERVICES_FAQ_FR : SERVICES_FAQ_EN

  return (
    <div>
      {/* Page Hero */}
      <header className="pt-20 md:pt-24 pb-14 md:pb-16 max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-[820px]">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-5">
            <span>{isFr ? 'SERVICES' : 'SERVICES'}</span>
          </div>

          <SplitReveal as="h1" className="font-display font-medium text-[42px] sm:text-[56px] md:text-[68px] leading-[1.02] tracking-[-0.04em] text-[#000000]">
            {content.services.title}
          </SplitReveal>

          <p className="mt-6 text-[17px] md:text-[18.5px] leading-[1.68] text-[#4f5350] max-w-[630px]">
            {isFr
              ? "Nous accompagnons votre produit à chaque étape afin que vous n'ayez jamais à gérer plusieurs équipes. Chaque projet est sur mesure ; l'appel découverte est gratuit."
              : 'We take your product through every stage, so you never have to manage several teams. Every project is custom; the discovery call is free.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              onClick={() => onNavigate('contact', 'contact-options')}
              className="lime-cta-group cursor-pointer"
            >
              <span className="lime-cta-pill px-7 h-[52px] inline-flex items-center text-[15px]">
                {content.nav.bookCall}
              </span>
              <span className="lime-cta-circle w-[52px] h-[52px]">
                <ArrowRight className="w-[18px] h-[18px] stroke-[2.2]" />
              </span>
            </button>

            <button
              onClick={() => onNavigate('contact', 'contact-form')}
              className="font-ui inline-flex items-center gap-2 text-[15px] font-medium text-[#000000] hover:text-[#7c3aed] transition-colors cursor-pointer group px-2 py-2"
            >
              <span>{content.finalCta.sendMessage}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </header>

      {/* Section 1: The A->Z Build (6 interactive rows — 05 SEO & 08 Marketing removed) */}
      <div id="stages" className="border-t border-[#e1e3e1]">
        <ServicesSection content={content} onNavigate={onNavigate} />
      </div>

      {/* Section 2: #included — Dark Rounded Grid Card with 12 Purple-Check Checklist Items */}
      <section id="included" className="py-12 md:py-20 px-4 md:px-10">
        <div className="max-w-[1240px] mx-auto bg-dark-grid text-[#f9f9f9] rounded-[36px] md:rounded-[40px] px-6 sm:px-12 md:px-16 py-16 md:py-20 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.45)]">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#c084fc] mb-4">
            <span>{isFr ? 'CE QUI EST INCLUS' : "WHAT'S INCLUDED"}</span>
          </div>

          <SplitReveal as="h2" className="font-display font-medium text-[34px] sm:text-[46px] md:text-[54px] leading-[1.04] tracking-[-0.035em] text-white max-w-[680px]">
            {isFr
              ? 'Tout ce dont votre produit a besoin pour être lancé.'
              : 'Everything your product needs to go live.'}
          </SplitReveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 font-ui">
            {included.map((item) => (
              <div
                key={item}
                className="py-5 border-b border-white/10 flex items-start gap-3.5"
              >
                <span className="w-6 h-6 rounded-full bg-[#9333ea] text-white inline-flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_16px_rgba(168,85,247,0.5)]">
                  <Check className="w-3.5 h-3.5 stroke-[2.8]" />
                </span>
                <span className="text-[15px] leading-[1.55] text-[#f3effa]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: #together — 5 Horizontal White Cards */}
      <section id="together" className="py-16 md:py-24 max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-4">
              <span>{isFr ? 'COMMENT NOUS TRAVAILLONS' : 'HOW WE WORK TOGETHER'}</span>
            </div>
            <SplitReveal as="h2" className="font-display font-medium text-[36px] md:text-[52px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
              {isFr ? 'Des étapes claires, sans surprises.' : 'Clear steps, no surprises.'}
            </SplitReveal>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[16px] text-[#5e5e5e]">
              {isFr ? 'Vous savez toujours ce qui arrive ensuite.' : 'You always know what happens next.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {steps.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-[24px] border border-[#e6e8e4] p-6 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.08)] flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-label text-[12px] font-medium text-[#7c3aed]">
                  {s.num}
                </span>
                <h3 className="font-display font-medium text-[22px] tracking-[-0.025em] text-[#000000] mt-3">
                  {s.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4f5350]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: Post-Launch Statement + Rafsan Care & Marketing Strategy Cards */}
      <PostLaunchSection content={content} />

      {/* Section 5: Services-Specific Folder-Tab FAQ */}
      <FaqSection
        content={content}
        customTitle={isFr ? 'Questions sur nos services.' : 'Questions about our services.'}
        customItems={faqItems}
      />
    </div>
  )
}
