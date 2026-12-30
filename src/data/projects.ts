import { ProjectItem } from './content'
import { GITHUB_PROJECTS } from './githubProjects'

/**
 * Everything the project page needs besides the text.
 *
 * HOW TO EDIT
 *  - video: replace the file public/assets/projects/<slug>.mp4 with your own (16:9 works best)
 *  - link:  put the live URL of the project in LINKS below
 *  - image / colour: edit MEDIA below
 */
const LINKS: Record<string, string> = {
  // weblix: 'https://your-live-site.com',
}

/** Used until a project has its own live URL (same target as the site's GitHub buttons) */
const FALLBACK_LINK = 'https://github.com/001rafsan'

interface MediaEntry {
  color: string
  /** darker partner of `color`, used by the full-height panel */
  deep: string
  gallery: string[]
}

const w = (n: string) => `./assets/work/${n}.webp`
const s = (n: string) => `./assets/cta/strip-${n}.webp`
const h = (n: string) => `./assets/hero/card-${n}.webp`

const MEDIA: Record<string, MediaEntry> = {
  weblix: { color: '#0d8078', deep: '#04403c', gallery: [s('01'), w('weblix-2'), w('weblix-1'), w('weblix-3')] },
  foliofa: { color: '#2348d6', deep: '#0b1a5c', gallery: [s('03'), h('13'), w('foliofa-2'), w('foliofa-3')] },
  bloodlink: { color: '#b3203a', deep: '#4c0a17', gallery: [s('05'), w('bloodlink-3'), w('bloodlink-1'), w('bloodlink-2')] },
  'lumio-ai': { color: '#7c4dea', deep: '#25105c', gallery: [s('02'), w('lumio-3'), w('lumio-2'), w('lumio-1')] },
  'maitre-yassine-janah': { color: '#3b3a4a', deep: '#15141d', gallery: [s('04'), h('01'), h('04')] },
  'dr-younes-imzilne': { color: '#0f7f92', deep: '#063b45', gallery: [s('06'), h('10'), w('weblix-3')] },
  'agadir-timlalin': { color: '#a8541f', deep: '#48210a', gallery: [s('07'), h('12'), h('11')] },
  'imsouane-wood-house': { color: '#7a5234', deep: '#2f1e12', gallery: [h('12'), s('07'), h('11')] },
  'harmony-surf-lodge': { color: '#24638f', deep: '#0c2a40', gallery: [s('07'), h('12'), h('11')] },
  darlux: { color: '#56625a', deep: '#1f2622', gallery: [s('10'), h('11'), h('01')] },
  darrap: { color: '#5b21b6', deep: '#22094a', gallery: [s('09'), h('03'), w('lumio-2')] },
  doconnect: { color: '#0b7a86', deep: '#043a40', gallery: [s('06'), h('05'), h('10')] },
  tament: { color: '#a86a12', deep: '#432803', gallery: [h('01'), s('04'), h('04')] },
  trustissue: { color: '#2b2a2e', deep: '#0e0d10', gallery: [s('08'), h('09'), h('04')] },
  'abc-enfants': { color: '#c2512b', deep: '#5a1f0b', gallery: [s('04'), h('04'), h('01')] },
  laneige: { color: '#4a7fb5', deep: '#173653', gallery: [h('01'), h('04'), s('04')] },
}

export interface ProjectMedia extends MediaEntry {
  cover: string
  /** Empty when the project has no film: the page then opens with a picture */
  video: string
  link: string
  /** Pictures after the opening frame, in order */
  frames: {
    wide: string
    full: string
    phone: boolean
    end: { src: string; tall: boolean }[]
    /** Screenshots made for these frames: show them whole, with only a little drift */
    whole: boolean
  }
}

export const getProjectMedia = (p: ProjectItem): ProjectMedia => {
  const gh = GITHUB_PROJECTS.find((g) => g.slug === p.slug)
  const m = MEDIA[p.slug] || (gh
    ? { color: gh.accentColor, deep: gh.deepColor || '#110726', gallery: [...gh.thumbs] }
    : { color: '#6d28d9', deep: '#1e0a45', gallery: [...p.thumbs] })
  const [g0, g1, g2, g3] = m.gallery
  const shots = gh?.shots
  return {
    ...m,
    cover: g0,
    video: gh && !gh.film ? '' : `./assets/projects/${p.slug}.mp4`,
    link: gh?.liveUrl || gh?.repoUrl || LINKS[p.slug] || FALLBACK_LINK,
    frames: shots
      ? {
          wide: shots.wide,
          full: shots.phone || g2,
          phone: !!shots.phone,
          end: [...shots.tall.map((src) => ({ src, tall: true })), { src: shots.last, tall: false }],
          whole: true,
        }
      : gh
      ? // Three pictures of its own: each is shown once
        { wide: g1, full: g2, phone: false, end: [], whole: false }
      : {
          wide: g0,
          full: g1,
          phone: false,
          end: [{ src: g2, tall: !!g3 }, ...(g3 ? [{ src: g3, tall: true }] : [])],
          whole: false,
        },
  }
}

export interface ExtendedProject extends ProjectItem {
  comingSoon?: boolean
}

export const CLIENT_PROJECTS: ExtendedProject[] = [
  {
    slug: 'weblix',
    title: 'Weblix Agency',
    subtitle: 'Digital agency for medical',
    year: '2023',
    category: 'Website · Brand · SEO',
    thumbs: ['./assets/work/weblix-1.webp', './assets/work/weblix-2.webp', './assets/work/weblix-3.webp'],
    summary: 'A high-converting website and brand system tailored for a specialized digital agency serving medical clinics and doctors.',
    deliverables: ['Brand Identity', 'UX Architecture', 'UI Design', 'Web Development', 'Technical SEO'],
    metrics: [
      { label: 'Lead conversion', value: '+64%' },
      { label: 'Lighthouse speed', value: '99/100' },
      { label: 'Delivery time', value: '4 weeks' },
    ],
    challenge: 'Medical clinics needed immediate clinical credibility and clear ROI from the first scroll.',
    solution: 'Rafsan crafted an authoritative medical visual language paired with interactive booking funnels and fast SEO landing pages.',
  },
  {
    slug: 'foliofa',
    title: 'Foliofa',
    subtitle: 'Invoicing SaaS & mobile app',
    year: '2026',
    category: 'SaaS · Mobile App · Brand',
    thumbs: ['./assets/work/foliofa-1.webp', './assets/work/foliofa-2.webp', './assets/work/foliofa-3.webp'],
    summary: 'End-to-end UX, web dashboard, iOS/Android mobile app, and visual identity for a modern invoicing SaaS.',
    deliverables: ['Product Strategy', 'Web SaaS UX/UI', 'Mobile App UI', 'Design System', 'Brand Identity'],
    metrics: [
      { label: 'Onboarding time', value: '-52%' },
      { label: 'Screens designed', value: '140+' },
      { label: 'Platforms', value: 'Web & Mobile' },
    ],
    challenge: 'Send compliant invoices in under 30 seconds across desktop and mobile without accounting bloat.',
    solution: 'Rafsan designed a crisp modular design system with real-time cashflow visibility and automated reminders.',
  },
  {
    slug: 'maitre-yassine-janah',
    title: 'Maître Yassine Janah',
    subtitle: 'Law firm · Agadir',
    year: '2026',
    category: 'Website · Editorial · SEO',
    thumbs: ['./assets/cta/strip-05.webp', './assets/cta/strip-06.webp', './assets/hero/card-03.webp'],
    summary: 'A refined editorial digital presence and consultation booking website for a respected law practice.',
    deliverables: ['Brand Direction', 'UX & Content Structure', 'Responsive Website', 'Local SEO'],
    metrics: [
      { label: 'Consultation inquiries', value: '+48%' },
      { label: 'Page load', value: '0.7s' },
      { label: 'Delivery', value: '3 weeks' },
    ],
    challenge: 'Present legal expertise with authority and clarity while making client contact effortless.',
    solution: 'Rafsan built a calm, high-trust typography-led website with structured practice areas and direct WhatsApp/email booking.',
  },
  {
    slug: 'dr-younes-imzilne',
    title: 'Dr Younes Imzilne',
    subtitle: 'Dental clinic',
    year: '2023',
    category: 'Healthcare · Website · Booking',
    thumbs: ['./assets/hero/card-10.webp', './assets/work/weblix-1.webp', './assets/work/weblix-3.webp'],
    summary: 'Modern patient-friendly clinic website with treatment guides and instant online appointment booking.',
    deliverables: ['UX Research', 'UI Design', 'Development', 'SEO'],
    metrics: [
      { label: 'Online bookings', value: '3.2x' },
      { label: 'Mobile score', value: '98/100' },
      { label: 'Bounce rate', value: '-35%' },
    ],
    challenge: 'Patients felt anxious browsing cluttered clinic sites with unclear pricing and booking flows.',
    solution: 'Rafsan created a reassuring visual layout with clear treatment timelines and a 2-step booking experience.',
  },
  {
    slug: 'agadir-timlalin',
    title: 'Agadir Timlalin',
    subtitle: 'Desert tours & activities',
    year: '2026',
    category: 'Tourism · E-commerce · SEO',
    thumbs: ['./assets/hero/card-11.webp', './assets/cta/strip-07.webp', './assets/hero/card-01.webp'],
    summary: 'Immersive tourism booking platform for curated sandboarding, quad, and coastal desert excursions.',
    deliverables: ['Booking UX', 'Visual Identity', 'Web Development', 'Multilingual SEO'],
    metrics: [
      { label: 'Direct bookings', value: '+78%' },
      { label: 'Languages', value: 'EN / FR' },
      { label: 'Conversion', value: '4.6%' },
    ],
    challenge: 'Stand out from generic tour aggregators and capture high-intent international travelers directly.',
    solution: 'Rafsan paired vivid photography with instant itinerary selection and frictionless WhatsApp/card checkout.',
  },
  {
    slug: 'imsouane-wood-house',
    title: 'Surf Wood House',
    subtitle: 'Surf stays · Imsouane',
    year: '2026',
    category: 'Hospitality · Website',
    thumbs: ['./assets/cta/strip-03.webp', './assets/hero/card-12.webp', './assets/cta/strip-08.webp'],
    summary: 'Atmospheric hospitality website and room reservation experience for a boutique coastal surf house.',
    deliverables: ['Art Direction', 'UI Design', 'Booking Flow', 'Performance SEO'],
    metrics: [
      { label: 'Direct stays', value: '+55%' },
      { label: 'Avg session', value: '2m 40s' },
      { label: 'Core Web Vitals', value: 'All Green' },
    ],
    challenge: 'Translate the warm handcrafted ocean-side atmosphere into a fast, commission-free direct booking channel.',
    solution: 'Rafsan crafted an editorial stay showcase with live room galleries and instant date inquiry.',
  },
  {
    slug: 'harmony-surf-lodge',
    title: 'Harmony Surf Lodge',
    subtitle: 'Surf camp · Morocco',
    year: '2026',
    category: 'Hospitality · Brand · Web',
    thumbs: ['./assets/cta/strip-03.webp', './assets/cta/strip-09.webp', './assets/hero/card-13.webp'],
    summary: 'Complete brand refresh and package-booking website for a full-experience surf and yoga camp.',
    deliverables: ['Brand Refresh', 'Package Builder UX', 'UI & Build', 'SEO'],
    metrics: [
      { label: 'Package bookings', value: '+61%' },
      { label: 'Speed index', value: '0.9s' },
      { label: 'Mobile share', value: '82%' },
    ],
    challenge: 'Simplify multi-tier surf + coaching + accommodation packages into an intuitive mobile booking journey.',
    solution: 'Rafsan designed clear visual package cards with transparent inclusions and one-tap inquiry.',
  },
  {
    slug: 'ayouroam',
    title: 'Ayouroam',
    subtitle: 'Travel · Coming soon',
    year: '2026',
    category: 'Travel Platform · In Progress',
    thumbs: ['./assets/cta/strip-01.webp', './assets/cta/strip-02.webp', './assets/cta/strip-04.webp'],
    summary: 'Next-generation curated travel discovery platform currently in private production at Rafsan Studio.',
    deliverables: ['Strategy', 'UX/UI', 'Full-Stack Build'],
    metrics: [],
    challenge: 'Currently under NDA.',
    solution: 'Launching soon.',
    comingSoon: true,
  },
]

export const CONCEPT_PROJECTS: ExtendedProject[] = [
  {
    slug: 'lumio-ai',
    title: 'Lumio AI',
    subtitle: 'AI frontend development SaaS',
    year: '2024',
    category: 'AI SaaS · Concept',
    thumbs: ['./assets/work/lumio-1.webp', './assets/work/lumio-2.webp', './assets/work/lumio-3.webp'],
    summary: 'Futuristic product design and landing page exploration for an AI-assisted frontend engineering workspace.',
    deliverables: ['Brand Direction', 'Landing Page UI', 'Workspace UI', 'Design Tokens'],
    metrics: [
      { label: 'Components', value: '85+' },
      { label: 'Theme', value: 'Dark + Purple' },
      { label: 'Status', value: 'Dribbble Feature' },
    ],
    challenge: 'Give developer AI tools tactile craft and unmistakable visual character.',
    solution: 'Rafsan combined obsidian depth with luminous accents and live preview framing.',
  },
  {
    slug: 'bloodlink',
    title: 'BloodLink',
    subtitle: 'Blood donation app',
    year: '2025',
    category: 'HealthTech · Mobile Concept',
    thumbs: ['./assets/work/bloodlink-1.webp', './assets/work/bloodlink-2.webp', './assets/work/bloodlink-3.webp'],
    summary: 'Urgent mobile donor-matching experience connecting hospitals with nearby verified blood donors.',
    deliverables: ['User Research', 'User Flows', 'Mobile UI', 'Interactive Prototype'],
    metrics: [
      { label: 'Urgent match', value: '3 taps' },
      { label: 'Accessibility', value: 'WCAG AA' },
      { label: 'Sprint', value: '2 weeks' },
    ],
    challenge: 'Eliminate friction during critical blood shortages where seconds matter.',
    solution: 'Rafsan designed a real-time compatibility alert feed with instant navigation to blood centers.',
  },
  {
    slug: 'darlux',
    title: 'DarLux',
    subtitle: 'Luxury real estate website',
    year: '2025',
    category: 'Real Estate · Web Concept',
    thumbs: ['./assets/hero/card-11.webp', './assets/cta/strip-05.webp', './assets/hero/card-03.webp'],
    summary: 'Minimal architectural web showcase for ultra-prime villas and luxury residences.',
    deliverables: ['Art Direction', 'Editorial Web UI', 'Interactive Filters'],
    metrics: [
      { label: 'Layout', value: 'Editorial Grid' },
      { label: 'Focus', value: 'High-net-worth UX' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Let architectural photography breathe while surfacing private viewing requests effortlessly.',
    solution: 'Rafsan crafted spacious Swiss-grid listings paired with discreet private inquiry drawers.',
  },
  {
    slug: 'darrap',
    title: 'DarRap',
    subtitle: 'Rap events & ticket booking app',
    year: '2025',
    category: 'Entertainment · Mobile App',
    thumbs: ['./assets/hero/card-09.webp', './assets/cta/strip-06.webp', './assets/work/lumio-2.webp'],
    summary: 'High-energy dark-mode concert discovery and QR ticket wallet built for hip-hop festivals and live shows.',
    deliverables: ['Mobile UX/UI', 'Ticket Pass UI', 'Design System'],
    metrics: [
      { label: 'Checkout flow', value: '15 sec' },
      { label: 'Palette', value: 'Neon Purple Dark' },
      { label: 'Screens', value: '32' },
    ],
    challenge: 'Create an electric concert vibe without sacrificing fast ticket checkout usability.',
    solution: 'Rafsan paired bold artist cards with instant seat selection and Apple/Google Wallet-style passes.',
  },
  {
    slug: 'doconnect',
    title: 'Doconnect',
    subtitle: 'Medical appointment app',
    year: '2025',
    category: 'HealthTech · Mobile App',
    thumbs: ['./assets/hero/card-01.webp', './assets/hero/card-10.webp', './assets/work/weblix-2.webp'],
    summary: 'Clean telemedicine and in-clinic doctor scheduling app designed for effortless family healthcare.',
    deliverables: ['UX Flows', 'Mobile UI', 'Prototype'],
    metrics: [
      { label: 'Booking time', value: '20 sec' },
      { label: 'Clarity score', value: 'High' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Make searching specialists and booking appointments stress-free for every age group.',
    solution: 'Rafsan built scannable doctor profiles with real-time slot chips and clear reminders.',
  },
  {
    slug: 'tament',
    title: 'TAMENT',
    subtitle: 'Moroccan honey e-commerce',
    year: '2025',
    category: 'E-commerce · Brand Concept',
    thumbs: ['./assets/cta/strip-08.webp', './assets/cta/strip-07.webp', './assets/hero/card-05.webp'],
    summary: 'Artisanal luxury e-commerce storefront celebrating pure Atlas mountain honey harvests.',
    deliverables: ['Brand Identity', 'E-commerce UI', 'Packaging Direction'],
    metrics: [
      { label: 'Style', value: 'Organic Luxury' },
      { label: 'Product cards', value: 'Interactive' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Elevate traditional artisanal produce into an export-ready luxury online flagship.',
    solution: 'Rafsan combined warm storytelling, origin provenance maps, and frictionless single-page checkout.',
  },
  {
    slug: 'trustissue',
    title: 'TrustIssue',
    subtitle: "Men's fashion website",
    year: '2025',
    category: 'Streetwear · E-commerce',
    thumbs: ['./assets/hero/card-08.webp', './assets/cta/strip-04.webp', './assets/hero/card-04.webp'],
    summary: 'Bold monochrome streetwear lookbook and drop storefront built for limited capsule releases.',
    deliverables: ['Storefront UI', 'Mobile Lookbook', 'Micro-interactions'],
    metrics: [
      { label: 'Aesthetic', value: 'Editorial Street' },
      { label: 'Drop UX', value: 'Fast Cart' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Capture high-attitude editorial energy while keeping sizing and checkout effortless.',
    solution: 'Rafsan paired oversized editorial typography with sticky quick-add size bars.',
  },
  {
    slug: 'abc-enfants',
    title: 'ABC Enfants',
    subtitle: 'Kids learning app',
    year: '2025',
    category: 'EdTech · Mobile App',
    thumbs: ['./assets/hero/card-13.webp', './assets/cta/strip-09.webp', './assets/hero/card-12.webp'],
    summary: 'Playful, joyful early-literacy mobile app teaching letters, sounds, and stories to young children.',
    deliverables: ['Child-Friendly UX', 'Illustrated UI', 'Gamification'],
    metrics: [
      { label: 'Target age', value: '3–7 yrs' },
      { label: 'Touch targets', value: 'Large 64px+' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Design an intuitive interface pre-readers can navigate purely through visual cues.',
    solution: 'Rafsan crafted tactile illustrated cards, audio prompts, and encouraging progress rewards.',
  },
  {
    slug: 'laneige',
    title: 'LANEIGE',
    subtitle: 'Skincare landing page · unofficial',
    year: '2025',
    category: 'Beauty · Landing Page',
    thumbs: ['./assets/cta/strip-10.webp', './assets/hero/card-04.webp', './assets/cta/strip-02.webp'],
    summary: 'Luminous hydration-inspired e-commerce landing page redesign exploring tactile beauty storytelling.',
    deliverables: ['Visual Concept', 'Interactive Hero', 'Product Showcase'],
    metrics: [
      { label: 'Style', value: 'Dewy Glass UI' },
      { label: 'Conversion', value: 'Story-led' },
      { label: 'Year', value: '2025' },
    ],
    challenge: 'Convey hydration texture and skincare efficacy through web motion and crisp visual hierarchy.',
    solution: 'Rafsan paired translucent glass cards with ingredient highlights and clean routine bundles.',
  },
]

/** "Next project" stays inside the list the visitor came from (home cards or the full work page) */
/** Project for a URL / history entry; undefined if the slug does not exist */
export const findProject = (
  slug: string | undefined,
  fromHome: boolean | undefined,
  homeProjects: ProjectItem[]
): ProjectItem | undefined => {
  const all: ProjectItem[] = [...GITHUB_PROJECTS, ...CLIENT_PROJECTS, ...CONCEPT_PROJECTS].filter(
    (p) => !('comingSoon' in p && p.comingSoon)
  )
  const lists = fromHome ? [homeProjects, all] : [all, homeProjects]
  return lists.flat().find((p) => p.slug === slug)
}

export const getNextProject = (current: ProjectItem, homeProjects: ProjectItem[]): ProjectItem => {
  const ghMatch = GITHUB_PROJECTS.some((p) => p.slug === current.slug)
  if (ghMatch) {
    const i = GITHUB_PROJECTS.findIndex((p) => p.slug === current.slug)
    return GITHUB_PROJECTS[(i + 1) % GITHUB_PROJECTS.length]
  }
  const all = [...CLIENT_PROJECTS, ...CONCEPT_PROJECTS].filter((p) => !p.comingSoon)
  const list = homeProjects.some((p) => p.title === current.title) ? homeProjects : all
  const i = list.findIndex((p) => p.slug === current.slug)
  return list[(i + 1) % list.length]
}
