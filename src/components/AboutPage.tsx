import React, { useRef, useState } from 'react'
import { motion, MotionValue, useMotionValueEvent, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CLIENT_LOGOS, Locale, ProjectItem, SiteContent } from '../data/content'
import { AboutScene } from './AboutScene'
import { useSectionProgress } from '../lib/useSectionProgress'
import { SplitReveal } from './fx/SplitReveal'
import { Rise } from './fx/Warp'
import { FounderLanyardBadge } from './FounderLanyardBadge'
import { TOOLS_LIST, ToolSvg } from './FounderSection'
import { TestimonialsSection } from './TestimonialsSection'
import { RouteId } from './Navbar'

interface AboutPageProps {
  content: SiteContent
  locale: Locale
  onNavigate: (route: RouteId, anchor?: string) => void
  onSelectProject: (project: ProjectItem, source?: HTMLElement | null) => void
}

const HERO_WORD = 'RAFSAN'

const HeroLetter: React.FC<{ ch: string; i: number; p: MotionValue<number> }> = ({ ch, i, p }) => {
  const a = 0.03 + i * 0.018
  const e = useTransform(p, [a, a + 0.13], [0, 1], { ease: (t) => t * t })
  const y = useTransform(e, [0, 1], ['0%', '165%'])
  const skewX = useTransform(e, [0, 1], [0, i % 2 ? 24 : -24])
  const rotate = useTransform(e, [0, 1], [0, i % 2 ? 9 : -12])
  const scaleX = useTransform(e, [0, 1], [1, 0.55])
  return (
    <motion.span style={{ y, skewX, rotate, scaleX }} className="inline-block origin-bottom-left will-change-transform">
      <span className="ab-letter inline-block" style={{ animationDelay: `${120 + i * 60}ms` }}>
        {ch}
      </span>
    </motion.span>
  )
}

/** Sticky opening: giant name -> camera pulls back -> statement */
const AboutHero: React.FC<{ isFr: boolean }> = ({ isFr }) => {
  const ref = useRef<HTMLElement>(null)
  const p = useSectionProgress(ref, ['start start', 'end end'])
  const scene = useTransform(p, [0, 0.9], [0, 1])
  const [say, setSay] = useState(false)
  useMotionValueEvent(p, 'change', (v) => setSay(v > 0.2))
  const leftX = useTransform(p, [0.8, 1], ['0vw', '-38vw'])
  const rightX = useTransform(p, [0.84, 1], ['0vw', '38vw'])
  const out = useTransform(p, [0.82, 0.98], [1, 0])
  const hint = useTransform(p, [0, 0.05], [1, 0])
  const dim = useTransform(p, [0.86, 1], [0, 1])

  const left = isFr ? ['Je suis', 'Rafsan', 'Build', 'Studio'] : ["Hello, I'm", 'Rafsan', 'Build', 'Studio']
  const right = isFr ? ["De l'idée", 'au lancement'] : ['From idea', 'to launch']

  return (
    <section ref={ref} className="relative h-[380vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <AboutScene progress={scene} />
        <div className="ab-plus" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((n) => (
            <span key={n}>+</span>
          ))}
        </div>

        <h1 className="ab-name" aria-label={isFr ? 'À propos de Rafsan' : 'About Rafsan'}>
          <span aria-hidden="true">
            {HERO_WORD.split('').map((ch, i) => (
              <HeroLetter key={i} ch={ch} i={i} p={p} />
            ))}
          </span>
        </h1>
        <motion.p style={{ opacity: hint }} className="ab-hint">
          {isFr ? 'Défiler pour explorer' : 'Scroll to explore'}
        </motion.p>

        <div className="ab-say">
          <motion.div style={{ x: leftX, opacity: out }}>
            {left.map((l, i) => (
              <SplitReveal key={l} play={say} delay={i * 90} className={i === 3 ? 'italic' : ''}>
                {l}
              </SplitReveal>
            ))}
          </motion.div>
          <motion.div style={{ x: rightX, opacity: out }} className="text-right">
            {right.map((l, i) => (
              <SplitReveal key={l} play={say} delay={260 + i * 90} className="italic">
                {l}
              </SplitReveal>
            ))}
          </motion.div>
        </div>
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black pointer-events-none" />
      </div>
    </section>
  )
}

const DriftWord: React.FC<{ p: MotionValue<number>; a: number; b: number; children: string }> = ({ p, a, b, children }) => {
  const opacity = useTransform(p, [a, b], [0.12, 1])
  return <motion.span style={{ opacity }}>{children} </motion.span>
}

/** Staggered lines that light up word by word while drifting sideways */
const DriftText: React.FC<{ lines: string[]; p: MotionValue<number>; range: [number, number]; side: 'l' | 'r' }> = ({
  lines,
  p,
  range,
  side,
}) => {
  const [a, b] = range
  const x = useTransform(p, [a, b + 0.16], side === 'l' ? ['16vw', '-8vw'] : ['20vw', '-14vw'])
  const total = lines.join(' ').split(' ').length
  let n = 0
  return (
    <motion.p style={{ x }} className={`ab-drift ${side === 'r' ? 'ab-drift-r' : ''}`}>
      {lines.map((line, i) => (
        <span key={line} className="block" style={{ marginLeft: `${i * 1.4}vw` }}>
          {line.split(' ').map((w, k) => {
            const s = a + ((b - a) * n++) / total
            return (
              <DriftWord key={k} p={p} a={s} b={s + 0.05}>
                {w}
              </DriftWord>
            )
          })}
        </span>
      ))}
    </motion.p>
  )
}

const AboutStatement: React.FC<{ isFr: boolean }> = ({ isFr }) => {
  const ref = useRef<HTMLElement>(null)
  const p = useSectionProgress(ref, ['start 70%', 'end end'])
  return (
    <section ref={ref} id="story" className="relative h-[230vh]">
      <div className="sticky top-0 h-[100svh] overflow-hidden flex flex-col justify-center gap-[9vh] px-6 md:px-10">
        <DriftText
          p={p}
          side="l"
          range={[0.05, 0.42]}
          lines={
            isFr
              ? ['Rafsan a commencé en 2022', 'comme mon studio de design.', 'Les clients voulaient plus', 'que de simples écrans.']
              : ['Rafsan started in 2022', 'as my design practice.', 'Clients kept asking for', 'more than screens.']
          }
        />
        <DriftText
          p={p}
          side="r"
          range={[0.44, 0.84]}
          lines={
            isFr
              ? ["Un seul processus, de l'idée", 'au lancement : architecture,', 'UI, apps et développement.']
              : ['So it became one process,', 'from idea to launch: full stack,', 'UI, apps and systems.']
          }
        />
      </div>
    </section>
  )
}

const LogoRow: React.FC<{ from: number; dir: 1 | -1; p: MotionValue<number> }> = ({ from, dir, p }) => {
  const x = useTransform(p, [0, 1], dir > 0 ? ['-22%', '0%'] : ['0%', '-22%'])
  const logos = [...CLIENT_LOGOS.slice(from), ...CLIENT_LOGOS.slice(0, from)]
  return (
    <motion.div style={{ x }} className="flex w-max items-center gap-[7vw] will-change-transform">
      {[...logos, ...logos].map((l, i) => (
        <img key={i} src={l.src} alt={i < logos.length ? l.name : ''} loading="lazy" className="ab-logo" />
      ))}
    </motion.div>
  )
}

const AboutBrands: React.FC<{ label: string }> = ({ label }) => {
  const ref = useRef<HTMLElement>(null)
  const p = useSectionProgress(ref, ['start end', 'end start'])
  return (
    <section ref={ref} className="relative py-[14vh] overflow-hidden">
      <SplitReveal as="h2" className="px-6 md:px-10 mb-[9vh] font-display uppercase text-[clamp(34px,7.4vw,118px)] leading-[0.95] tracking-[-0.05em] text-white">
        {label}
      </SplitReveal>
      <div className="space-y-[8vh]">
        <LogoRow from={0} dir={-1} p={p} />
        <LogoRow from={3} dir={1} p={p} />
        <LogoRow from={6} dir={-1} p={p} />
      </div>
    </section>
  )
}

interface CardData {
  letter: string
  title: string
  desc: string
  items: string[]
}

const FlipCard: React.FC<{ card: CardData; i: number; p: MotionValue<number> }> = ({ card, i, p }) => {
  // Start as one stack in the middle, fan out into a row, then turn over one by one
  const spread = [0.06, 0.34]
  const turn = 0.36 + i * 0.12
  const x = useTransform(p, spread, [`${(1.5 - i) * 104}%`, '0%'])
  const rotate = useTransform(p, [0, 0.34], [(i - 1.5) * 5, 0])
  const y = useTransform(p, [0, 0.2, 0.34], ['0%', i % 2 ? '-7%' : '7%', '0%'])
  const rotateY = useTransform(p, [turn, turn + 0.16], [0, 180])
  return (
    <motion.div style={{ x, y, rotate, zIndex: 4 - i }} className="ab-card">
      <motion.div style={{ rotateY }} className="ab-card-in">
        <div className="ab-face ab-front" aria-hidden="true">
          <span>{card.letter}</span>
          <span className="self-end rotate-180">{card.letter}</span>
        </div>
        <div className="ab-face ab-back">
          <div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
          <ul>
            {card.items.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  )
}

const AboutExpertise: React.FC<{ cards: CardData[]; title: string }> = ({ cards, title }) => {
  const ref = useRef<HTMLElement>(null)
  const p = useSectionProgress(ref, ['start start', 'end end'])
  return (
    <section ref={ref} id="mark" className="ab-expert relative">
      <div className="ab-expert-stage">
        <SplitReveal as="h2" step={9} className="ab-expert-title">
          {title}
        </SplitReveal>
        <div className="ab-cards">
          {cards.map((c, i) => (
            <FlipCard key={c.title} card={c} i={i} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

const AboutRecord: React.FC<{
  isFr: boolean
  timeline: { year: string; title: string; sub: string }[]
}> = ({ isFr, timeline }) => {
  const ref = useRef<HTMLElement>(null)
  const p = useSectionProgress(ref, ['start end', 'end start'])
  const x1 = useTransform(p, [0, 1], ['12vw', '-22vw'])
  const x2 = useTransform(p, [0, 1], ['-18vw', '20vw'])
  const credentials = [
    { t: 'DIU Hackathon — Build with AI', s: isFr ? 'Participant · 2026' : 'Hackathon · 2026' },
  ]
  return (
    <section ref={ref} id="experience" className="ab-record">
      <div className="ab-giant" aria-hidden="true">
        <motion.span style={{ x: x1 }} className="italic">
          RAFSAN
        </motion.span>
        <motion.span style={{ x: x2 }}>STUDIO</motion.span>
      </div>
      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        <SplitReveal as="h2" className="ab-record-title">
          {isFr ? 'Expérience' : 'Experience'}
        </SplitReveal>
        <div className="border-t border-white/20">
          {timeline.map((row, i) => (
            <Rise key={`${row.year}-${i}`}>
              <div className="ab-row">
                <span>{row.year}</span>
                <div>
                  <h3>{row.title}</h3>
                  {row.sub && <p>{row.sub}</p>}
                </div>
              </div>
            </Rise>
          ))}
        </div>
        <SplitReveal as="h2" className="ab-record-title mt-[12vh]">
          {isFr ? 'Certifications' : 'Credentials'}
        </SplitReveal>
        <div className="border-t border-white/20">
          {credentials.map((c) => (
            <Rise key={c.t}>
              <div className="ab-row">
                <span>{c.s}</span>
                <div className="flex items-center justify-between gap-4">
                  <h3>{c.t}</h3>
                </div>
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  )
}

export const AboutPage: React.FC<AboutPageProps> = ({
  content,
  locale,
  onNavigate,
  onSelectProject,
}) => {
  const isFr = locale === 'fr'

  const cards: CardData[] = isFr
    ? [
        { letter: 'S', title: 'Stratégie', desc: 'Une direction claire avant de construire.', items: ['Découverte produit', 'Roadmap claire', 'Contenu et mots-clés'] },
        { letter: 'E', title: 'Expérience', desc: 'Des parcours fluides centrés utilisateur.', items: ['Parcours utilisateur', 'Wireframes', 'Prototype'] },
        { letter: 'I', title: 'Interface', desc: 'Clarté, marque et équilibre visuel.', items: ['Design UI', 'Identité de marque', 'Design system'] },
        { letter: 'D', title: 'Développement', desc: 'Des produits rapides, fiables et durables.', items: ['Site web ou application', 'APIs & Firebase', 'Performance & 3D', 'Sécurité et déploiement'] },
      ]
    : [
        { letter: 'S', title: 'Strategy', desc: 'A clear direction before anything is built.', items: ['Product discovery', 'Clear roadmap', 'Architecture & scope'] },
        { letter: 'E', title: 'Experience', desc: 'Easy, human-centered journeys.', items: ['User flows', 'Wireframes', 'Prototype'] },
        { letter: 'I', title: 'Interface', desc: 'Clarity, brand and visual balance.', items: ['UI design', 'Brand identity', 'Design system'] },
        { letter: 'D', title: 'Development', desc: 'Products that work, load fast and last.', items: ['Full stack web or app', 'APIs & Firebase', '3D & motion systems', 'Security & deployment'] },
      ]

  const howSteps = [
    {
      num: '01',
      title: isFr ? 'Appel gratuit' : 'Free call',
      desc: isFr
        ? 'Nous parlons de votre idée, vos objectifs et votre budget. Sans engagement.'
        : 'We talk about your idea, goals and budget. Free, no commitment.',
    },
    {
      num: '02',
      title: isFr ? 'Proposition' : 'Proposal',
      desc: isFr
        ? 'Un périmètre, un planning et un prix clairs pour votre projet.'
        : 'A clear scope, timeline and price for your project.',
    },
    {
      num: '03',
      title: isFr ? 'Création' : 'Build',
      desc: isFr
        ? 'UX, UI et développement, avec vos retours à chaque étape.'
        : 'UX, UI and full-stack development, with your feedback at every step.',
    },
    {
      num: '04',
      title: isFr ? 'Lancement' : 'Launch',
      desc: isFr
        ? 'Mise en ligne et vérification sur chaque appareil.'
        : 'We put your product live and check it on every device.',
    },
    {
      num: '05',
      title: isFr ? 'Suivi' : 'Care',
      desc: isFr
        ? 'Hébergement, mises à jour, sécurité et support après le lancement.'
        : 'Hosting, updates, security and support after launch.',
    },
  ]

  const values = [
    {
      num: '01',
      title: isFr ? "La clarté d'abord" : 'Clarity first',
      desc: isFr
        ? 'Nous clarifions le plan avant de dessiner le moindre écran.'
        : 'We make the plan clear before we design anything.',
    },
    {
      num: '02',
      title: isFr ? 'Un design qui fonctionne' : 'Design that works',
      desc: isFr
        ? 'Beau ne suffit pas ; chaque écran a un rôle précis.'
        : 'Beautiful is not enough; every screen has a job.',
    },
    {
      num: '03',
      title: isFr ? 'Une équipe, un processus' : 'One team, one process',
      desc: isFr
        ? 'Stratégie, design et développement sous un même toit.'
        : 'Strategy, design and development under one roof.',
    },
    {
      num: '04',
      title: isFr ? 'Des résultats honnêtes' : 'Honest results',
      desc: isFr
        ? 'Pas de fausses promesses. Nous construisons ce qui vous fait grandir.'
        : 'No inflated promises. We build what helps you grow and measure it.',
    },
  ]

  const timeline = [
    {
      year: '2023',
      title: isFr ? 'Début en développement Full Stack' : 'Started Full Stack Development',
      sub: isFr
        ? 'React, TypeScript, Node.js, Firebase et design UI.'
        : 'React, TypeScript, Node.js, Firebase, and modern UI engineering.',
    },
    {
      year: '2026',
      title: isFr
        ? 'Frontend Developer chez DIU CSE Tech'
        : 'Frontend Developer at DIU CSE Tech',
      sub: isFr ? '4 mois · 2026' : '4 months · 2026',
    },
    {
      year: '2026',
      title: 'DIU Hackathon — Build with AI',
      sub: isFr ? 'Hackathon AI & développement web.' : 'AI & full-stack build hackathon.',
    },
    {
      year: isFr ? "Aujourd'hui" : 'Today',
      title: isFr
        ? 'Rafsan Build Studio — Full Stack, Mobile Apps & 3D Web'
        : 'Rafsan Build Studio — Full Stack, Mobile Apps & 3D Web',
      sub: '',
    },
  ]

  return (
    <div>
      <div className="ab-dark">
        <AboutHero isFr={isFr} />
        <AboutStatement isFr={isFr} />

        {/* Founder */}
        <section className="relative max-w-[1400px] mx-auto px-6 md:px-10 py-[12vh]">
          <SplitReveal as="h2" step={45} className="ab-spaced">
            {isFr ? 'Fondateur' : 'Founder'}
          </SplitReveal>
          <div className="mt-[7vh] grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-6 flex justify-center lg:justify-start">
              <FounderLanyardBadge showCaption captionName="Rafsan" captionRole={content.founder.role} />
            </div>
            <Rise className="lg:col-span-6">
              <p className="text-[18px] md:text-[21px] leading-[1.6] text-white/80 max-w-[560px]">
                {isFr
                  ? "Fondateur de Rafsan Build Studio. Plus de 3 ans d'expérience en développement full-stack, applications mobiles Kotlin, systèmes NFC et expériences web 3D. Vous travaillez directement avec moi, de l'idée au lancement."
                  : "Founder of Rafsan Build Studio. 3+ years of experience as a Full Stack Developer building production websites, Kotlin mobile apps, NFC systems, and interactive 3D web experiences. You work directly with me, from idea to launch."}
              </p>
              <p className="mt-5 text-[14px] text-white/55">
                {isFr ? 'Bangladesh · à distance · depuis 2023' : 'Bangladesh · working worldwide · 3+ years experience'}
              </p>
              <div className="bg-dark-grid !bg-none !bg-transparent mt-9 flex flex-wrap items-center gap-5">
                <button onClick={() => onNavigate('contact', 'contact-options')} className="lime-cta-group cursor-pointer">
                  <span className="lime-cta-pill px-7 h-[52px] inline-flex items-center text-[15px]">
                    {content.nav.bookCall}
                  </span>
                  <span className="lime-cta-circle w-[52px] h-[52px]">
                    <ArrowRight className="w-[18px] h-[18px] stroke-[2.2]" />
                  </span>
                </button>
                <button
                  onClick={() => onNavigate('contact', 'contact-form')}
                  className="font-ui text-[15px] font-medium text-white hover:text-[#c084fc] transition-colors cursor-pointer px-2 py-2"
                >
                  {content.finalCta.sendMessage}
                </button>
              </div>
            </Rise>
          </div>
        </section>

        <AboutBrands label={isFr ? 'Les marques qui nous font confiance' : 'Brands we work with'} />
        <AboutRecord isFr={isFr} timeline={timeline} />
        <AboutExpertise
          cards={cards}
          title={
            isFr
              ? 'Un savoir-faire complet : stratégie, expérience, interface et développement.'
              : 'One studio across strategy, experience, interface and development.'
          }
        />
      </div>

      {/* Section 3: #how — 5 Horizontal Cards */}
      <section id="how" className="py-16 md:py-24 max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-[680px] mb-12">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-4">
            <span>{isFr ? 'NOTRE MÉTHODE' : 'HOW WE WORK'}</span>
          </div>
          <SplitReveal as="h2" className="font-display font-medium text-[36px] md:text-[52px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
            {isFr ? 'Un studio interne. Un processus.' : 'One in-house studio. One process.'}
          </SplitReveal>
          <p className="mt-4 text-[16px] text-[#5e5e5e]">
            {isFr
              ? 'La même équipe du premier appel au lancement, sans rien perdre en chemin.'
              : 'The same team from the first call to launch day, so nothing gets lost between people.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {howSteps.map((s) => (
            <div
              key={s.num}
              className="bg-white rounded-[24px] border border-[#e6e8e4] p-6 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.08)]"
            >
              <span className="font-mono-label text-[12px] font-medium text-[#7c3aed]">{s.num}</span>
              <h3 className="font-display font-medium text-[22px] tracking-[-0.025em] text-[#000000] mt-3">
                {s.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4f5350]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: #values — Dark Rounded Card with 4 Core Value Cards */}
      <section id="values" className="py-10 md:py-16 px-4 md:px-10">
        <div className="max-w-[1240px] mx-auto bg-dark-grid text-[#f9f9f9] rounded-[36px] md:rounded-[40px] px-6 sm:px-12 md:px-16 py-16 md:py-20 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.45)]">
          <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#c084fc] mb-4">
            <span>{isFr ? 'VALEURS' : 'VALUES'}</span>
          </div>
          <SplitReveal as="h2" className="font-display font-medium text-[36px] md:text-[52px] leading-[1.03] tracking-[-0.035em] text-white mb-12">
            {isFr ? 'Ce qui nous tient à cœur.' : 'What we care about.'}
          </SplitReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div
                key={v.num}
                className="rounded-[24px] bg-white/[0.04] border border-white/10 p-6 hover:border-[#c084fc]/40 transition-colors"
              >
                <span className="font-mono-label text-[12px] text-[#c084fc]">{v.num}</span>
                <h3 className="font-display font-medium text-[21px] text-white mt-3">{v.title}</h3>
                <p className="mt-3 text-[14.5px] leading-[1.62] text-[#b8b0c7]">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: #tools — Tools & Stack Marquee */}
      <section id="tools" className="py-12 md:py-16 max-w-[1240px] mx-auto px-6 md:px-10">
        <div className="inline-flex items-center gap-2 font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-3">
          <span>{isFr ? 'OUTILS & STACK' : 'TOOLS & STACK'}</span>
        </div>
        <SplitReveal as="h2" className="font-display font-medium text-[32px] md:text-[44px] leading-[1.05] tracking-[-0.03em] text-[#000000] mb-8">
          {isFr ? 'Les outils que nous utilisons chaque jour.' : 'The tools we use every day.'}
        </SplitReveal>

        <div className="relative overflow-hidden hero-strip-mask py-3">
          <div className="animate-marquee-slow gap-4">
            {[...TOOLS_LIST, ...TOOLS_LIST, ...TOOLS_LIST].map((tool, i) => (
              <div
                key={`${tool.name}-${i}`}
                className="px-5 h-[64px] shrink-0 rounded-[18px] bg-white border border-[#eceee9] shadow-[0_4px_14px_-6px_rgba(0,0,0,0.06)] flex items-center gap-3 text-[#5e5e5e] hover:text-[#000000] hover:border-[#c084fc] transition-all font-ui"
              >
                <ToolSvg name={tool.name} />
                <span className="text-[14px] font-medium whitespace-nowrap">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials Scroll-Expanding Card */}
      <TestimonialsSection content={content} onSelectProject={onSelectProject} />
    </div>
  )
}
