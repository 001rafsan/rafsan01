export type Locale = 'en' | 'fr'

export interface ProjectItem {
  slug: string
  title: string
  subtitle: string
  year: string
  category: string
  thumbs: [string, string, string]
  summary: string
  deliverables: string[]
  metrics: { label: string; value: string }[]
  challenge: string
  solution: string
}

export interface ServiceItem {
  num: string
  slug: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  highlightTag?: string
  preview: string
  deliverables: string[]
}

export interface ProcessStep {
  num: string
  title: string
  description: string
  icon: 'idea' | 'ux' | 'ui' | 'dev' | 'seo' | 'launch'
}

export interface TestimonialItem {
  id: string
  name: string
  role: string
  quote: string
  avatar: string
  projectSlug?: string
}

export interface FaqItem {
  num: string
  question: string
  answer: string
}

export interface SiteContent {
  metaTitle: string
  nav: {
    home: string
    work: string
    services: string
    about: string
    contact: string
    bookCall: string
    menu: string
    close: string
  }
  hero: {
    prefix: string
    to: string
    words: string[]
    subtitle: string
    bookCall: string
    viewWork: string
  }
  clientsLabel: string
  work: {
    eyebrow: string
    title: string
    subtitle: string
    viewAll: string
    openCase: string
    backToWork: string
    projects: ProjectItem[]
  }
  services: {
    eyebrow: string
    title: string
    subtitle: string
    explore: string
    whatWeBuild: string
    buildTypes: string[]
    items: ServiceItem[]
  }
  process: {
    eyebrow: string
    title: string
    subtitle: string
    link: string
    steps: ProcessStep[]
  }
  founder: {
    eyebrow: string
    available: string
    hello: string
    imName: string
    role: string
    bio: string
    bookCall: string
    moreAbout: string
    toolsLabel: string
  }
  testimonials: {
    eyebrow: string
    viewProject: string
    items: TestimonialItem[]
  }
  postLaunch: {
    beforeHighlight: string
    highlight: string
    afterHighlight: string
    careEyebrow: string
    careTitle: string
    careBody: string
    carePills: string[]
    careBefore: { label: string; status: string }[]
    careAfter: { label: string; status: string }[]
    marketingEyebrow: string
    marketingTitle: string
    marketingBody: string
    marketingNote: string
    newLead: string
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    items: FaqItem[]
  }
  banner: {
    left: string
    right: string
    leftTag: string
    rightTag: string
  }
  finalCta: {
    badgeText: string
    line1: string
    line2Prefix: string
    words: string[]
    subtitle: string
    bookCall: string
    sendMessage: string
  }
  footer: {
    tagline: string
    copyright: string
    studio: string
    connect: string
    contact: string
    insights: string
    privacy: string
    terms: string
    backToTop: string
  }
  chat: {
    label: string
    title: string
    body: string
    bookCall: string
    sendMessage: string
  }
  contactPage: {
    eyebrow: string
    title: string
    subtitle: string
    callTitle: string
    callDesc: string
    callBtn: string
    whatsappTitle: string
    whatsappDesc: string
    whatsappBtn: string
    formTitle: string
    nameLabel: string
    emailLabel: string
    companyLabel: string
    typeLabel: string
    typePlaceholder: string
    types: string[]
    messageLabel: string
    messagePlaceholder: string
    preferredLabel: string
    consent: string
    submit: string
    sentTitle: string
    sentBody: string
  }
  aboutPage: {
    eyebrow: string
    title: string
    subtitle: string
    storyTitle: string
    storyP1: string
    storyP2: string
    values: { num: string; title: string; desc: string }[]
  }
}

export const CONTENT: Record<Locale, SiteContent> = {
  en: {
    metaTitle: 'rafsan01 — Towfiqul Rafsan | Full Stack Developer & Build Studio',
    nav: {
      home: 'Home',
      work: 'Work',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
      bookCall: 'Book a free call',
      menu: 'Menu',
      close: 'Close',
    },
    hero: {
      prefix: 'From Idea',
      to: 'to',
      words: ['Launch.', 'SaaS.', 'Website.', 'Mobile App.', 'Dashboard.'],
      subtitle:
        'We design and build websites, apps, SaaS and dashboards, from idea to launch. Built to rank on Google and bring you customers.',
      bookCall: 'Book a free call',
      viewWork: 'View our work',
    },
    clientsLabel: "BRANDS WE'VE BUILT FOR",
    work: {
      eyebrow: 'SELECTED WORK',
      title: 'Real products for real clients.',
      subtitle:
        'Plus design explorations that show how we think. Every card opens a full case study.',
      viewAll: 'View all projects',
      openCase: 'Open case study',
      backToWork: 'Back to all projects',
      projects: [
        {
          slug: 'weblix',
          title: 'Website UI + Backend',
          subtitle: 'Full-stack web apps & dashboards',
          year: '2026',
          category: 'Website · UI · Backend',
          thumbs: [
            './assets/showcase/watch24bd.jpg',
            './assets/showcase/appiex.jpg',
            './assets/showcase/mamunwifi.jpg',
          ],
          summary:
            'A high-converting website and brand system tailored for modern clinics, SaaS teams, and full-stack web products.',
          deliverables: ['Brand Identity', 'UX Architecture', 'UI Design', 'Web Development', 'Backend APIs'],
          metrics: [
            { label: 'Lead conversion', value: '+64%' },
            { label: 'Lighthouse speed', value: '99/100' },
            { label: 'Delivery time', value: '4 weeks' },
          ],
          challenge:
            'Modern businesses need fast, trustworthy full-stack products with seamless UI and reliable backend architecture.',
          solution:
            'Rafsan crafted clean, responsive UI systems paired with fast APIs, interactive funnels, and SEO-structured landing pages.',
        },
        {
          slug: 'foliofa',
          title: 'Game Industry',
          subtitle: 'Gaming platforms & interactive UI',
          year: '2026',
          category: 'Gaming · Web · Mobile UI',
          thumbs: [
            './assets/showcase/games/ludo.jpg',
            './assets/showcase/games/taash.jpg',
            './assets/showcase/games/chess.jpg',
          ],
          summary:
            'End-to-end UX, web portal, mobile companion UI, and visual design system crafted for modern gaming experiences.',
          deliverables: ['Product Strategy', 'Web Portal UX/UI', 'Mobile App UI', 'Design System', 'Brand Identity'],
          metrics: [
            { label: 'Onboarding time', value: '-52%' },
            { label: 'Screens designed', value: '140+' },
            { label: 'Platforms', value: 'Web & iOS/Android' },
          ],
          challenge:
            'Deliver an ultra-responsive, high-contrast gaming interface that feels crisp and effortless on every screen.',
          solution:
            'Rafsan simplified every flow into modular high-speed components with real-time stats and cohesive visual polish.',
        },
        {
          slug: 'bloodlink',
          title: 'Skills Repo',
          subtitle: '100 open-source skills for AI agents',
          year: '2026',
          category: 'Open Source · Frontend · GitHub',
          thumbs: [
            './assets/showcase/projects/agent-skills-4.webp',
            './assets/showcase/projects/agent-skills.webp',
            './assets/showcase/projects/agent-skills-5.webp',
          ],
          summary:
            'One hundred original skills for AI coding agents, in ten categories, with tested scripts.',
          deliverables: ['Component Library', 'Documentation', 'Starter Kits', 'GitHub Releases'],
          metrics: [
            { label: 'Stack', value: 'React + TS' },
            { label: 'Accessibility', value: 'WCAG AA' },
            { label: 'License', value: 'Open Source' },
          ],
          challenge:
            'Rebuilding core UI patterns from scratch slows down shipping across projects.',
          solution:
            'Rafsan packaged tested, production-ready frontend skills and modular layouts into a single clean repository.',
        },
        {
          slug: 'lumio-ai',
          title: 'Features',
          subtitle: 'Interactive components & motion experiments',
          year: '2025',
          category: 'UI Features · Motion · WebGL',
          thumbs: [
            './assets/hero/hero-03.jpg',
            './assets/showcase/timedune.jpg',
            './assets/hero/hero-09.jpg',
          ],
          summary:
            'Signature interactive features including smooth scroll choreography, WebGL carousels, physics cursors, and dark-mode UI kits.',
          deliverables: ['Motion Systems', 'WebGL Shaders', 'Interactive Widgets', 'Design Tokens'],
          metrics: [
            { label: 'Component variants', value: '85+' },
            { label: 'Theme system', value: 'Black + Purple' },
            { label: 'Frame rate', value: '60 FPS' },
          ],
          challenge:
            'Stand out visually with tactile micro-interactions without hurting loading speed or usability.',
          solution:
            'Rafsan paired pure-black surfaces with crisp purple accents, GPU-accelerated transitions, and responsive controls.',
        },
      ],
    },
    services: {
      eyebrow: 'SERVICES',
      title: 'One studio. One process. From idea to launch.',
      subtitle: 'Every product we build is designed to bring results, not just look good.',
      explore: 'Explore services',
      whatWeBuild: 'WHAT WE BUILD',
      buildTypes: ['Websites', 'Mobile apps', 'SaaS', 'Dashboards', 'E-commerce'],
      items: [
        {
          num: '01',
          slug: 'idea-strategy',
          title: 'Idea & Strategy',
          subtitle: 'Product discovery',
          description: 'We turn your idea into a clear plan before anything is built.',
          tags: ['Research', 'Roadmap', 'MVP'],
          preview: './assets/services/idea.webp',
          deliverables: ['Market & competitor audit', 'Feature prioritization', 'MVP scope & timeline'],
        },
        {
          num: '02',
          slug: 'ux',
          title: 'UX',
          subtitle: 'User experience',
          description: 'We understand your users so your product feels easy from the first click.',
          tags: ['User flows', 'Wireframes', 'Prototype'],
          preview: './assets/services/ux.webp',
          deliverables: ['Information architecture', 'User journey mapping', 'Interactive wireframes'],
        },
        {
          num: '03',
          slug: 'ui-brand',
          title: 'UI & Brand',
          subtitle: 'User interface & identity',
          description:
            'A modern interface with a clear identity, so your product looks professional and builds trust from day one.',
          tags: ['UI design', 'Brand identity', 'Design system'],
          preview: './assets/services/ui.webp',
          deliverables: ['Logo & visual direction', 'Responsive high-fidelity UI', 'Reusable Figma design system'],
        },
        {
          num: '04',
          slug: 'development',
          title: 'Development',
          subtitle: 'Frontend · Backend · API',
          description: 'We build your product, fast, reliable and ready to grow.',
          tags: ['Frontend', 'Backend', 'API', 'CMS'],
          highlightTag: 'AI chatbot included',
          preview: './assets/services/dev.webp',
          deliverables: ['Next.js / React / Webflow build', 'Backend & database APIs', '24/7 AI assistant integration'],
        },
        {
          num: '05',
          slug: 'security-speed',
          title: 'Security & Speed',
          subtitle: 'Fast & protected',
          description: 'Your website loads fast and stays protected.',
          tags: ['SSL', 'Backups', 'Performance'],
          preview: './assets/services/security.webp',
          deliverables: ['SSL & hardened headers', 'Automated daily backups', 'CDN & image optimization'],
        },
        {
          num: '06',
          slug: 'launch',
          title: 'Launch & Care',
          subtitle: 'Hosting · Maintenance · Support',
          description: 'We launch your product and take care of it after.',
          tags: ['Hosting', 'Updates', 'Support'],
          preview: './assets/services/launch.webp',
          deliverables: ['Zero-downtime deployment', 'Ongoing security updates', 'Priority direct support'],
        },
      ],
    },
    process: {
      eyebrow: 'EXPERTISE.',
      title: 'What I build, & what backs it up.',
      subtitle: 'Frontend engineering, verified skills, live deployments, and real credentials.',
      link: 'View full portfolio',
      steps: [
        {
          num: '01',
          title: 'Full Stack Development.',
          description: 'End-to-end web architecture with React, Next.js, TypeScript, Svelte, Node.js, Firebase Auth, Cloud Firestore, and REST APIs.',
          icon: 'dev',
        },
        {
          num: '02',
          title: 'Core Skills.',
          description: 'Three.js 3D & WebGL, Rapier physics, Tailwind CSS, Framer Motion, Lenis smooth scroll, Python automation, and Git workflows.',
          icon: 'ui',
        },
        {
          num: '03',
          title: 'Systems & Features.',
          description: 'Real-time multiplayer state sync, NFC/RFID protocol decoding, SoftPOS flows, AI agent architectures, and high-speed CDN delivery.',
          icon: 'launch',
        },
        {
          num: '04',
          title: 'App Development.',
          description: 'Native Kotlin & mobile-first engineering focused on offline-first architecture, custom input engines, and touch-friendly admin dashboards.',
          icon: 'seo',
        },
      ],
    },
    founder: {
      eyebrow: 'THE FOUNDER.',
      available: 'Available for new projects.',
      hello: 'Hello,',
      imName: "I'm Rafsan.",
      role: 'Founder & Lead Full Stack Developer at Rafsan.',
      bio: '3+ years of experience specializing in React, Next.js, TypeScript, Node.js, Firebase, Kotlin mobile apps, Three.js 3D experiences, and NFC/RFID protocol engineering. Focused on clean architecture, smooth motion, and fast production systems.',
      bookCall: 'Book a free call',
      moreAbout: 'More about Rafsan',
      toolsLabel: 'TOOLS WE USE.',
    },
    testimonials: {
      eyebrow: 'TESTIMONIALS',
      viewProject: 'View project',
      items: [
        {
          id: 'watch24bd',
          name: 'Watch24BD Team',
          role: 'WATCH24BD · WWW.WATCH24BD.COM',
          quote:
            "Rafsan built the entire Watch24BD storefront and mobile admin workflow from the ground up. Fast loading, clean brand filtering, and effortless order management on every device.",
          avatar: './assets/brands/watch24bd.png',
          projectSlug: 'watch24bd-web',
        },
      ],
    },
    postLaunch: {
      beforeHighlight: 'Launching is just the beginning. We stay with you ',
      highlight: 'after launch,',
      afterHighlight:
        ' keep your product fast, safe and up to date, and help you grow it with a strategy built for your business.',
      careEyebrow: 'RAFSAN CARE',
      careTitle: "We don't disappear after launch.",
      careBody:
        'Hosting, updates and support handled by the same team that built your product.',
      carePills: ['Hosting', 'Maintenance', 'Updates', 'Security', 'Support'],
      careBefore: [
        { label: 'Hosting', status: 'Setting up' },
        { label: 'Updates', status: 'Pending' },
        { label: 'Security scan', status: 'Running' },
        { label: 'Backup', status: 'Scheduled' },
        { label: 'Support request', status: 'New' },
      ],
      careAfter: [
        { label: 'Hosting', status: 'Live' },
        { label: 'Updates', status: 'Installed' },
        { label: 'Security', status: 'Protected' },
        { label: 'Backup', status: 'Completed' },
        { label: 'Support', status: 'Answered' },
      ],
      marketingEyebrow: 'Optional · Custom',
      marketingTitle: 'Marketing Strategy',
      marketingBody: 'A strategy built for your product, goals and budget. No templates.',
      marketingNote: 'Ask about it during your call.',
      newLead: 'New lead',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions founders ask.',
      subtitle: 'Still have a question? Ask our assistant or message us on WhatsApp.',
      items: [
        {
          num: '01',
          question: 'How much does a project cost?',
          answer:
            'Every project is custom. We share a clear quote after our first call, based on your goals and scope.',
        },
        {
          num: '02',
          question: 'How long does it take?',
          answer:
            'It depends on the product. We give you a clear timeline after the discovery call.',
        },
        {
          num: '03',
          question: 'Do you work with international clients?',
          answer:
            'Yes. We work with clients worldwide, in English, French and Arabic.',
        },
        {
          num: '04',
          question: 'Do you add an AI chatbot to the website?',
          answer:
            'Yes. It answers your customers and books appointments automatically, 24/7, even when you are offline.',
        },
        {
          num: '05',
          question: 'Do you offer support after launch?',
          answer:
            'Yes. Rafsan Care covers hosting, maintenance, updates, security and support.',
        },
      ],
    },
    banner: {
      left: 'Rafsan',
      right: 'Studio',
      leftTag: 'DIGITAL PRODUCT STUDIO',
      rightTag: 'FROM IDEA TO LAUNCH',
    },
    finalCta: {
      badgeText: "Brands we've built for",
      line1: 'HAVE AN IDEA?',
      line2Prefix: "LET'S",
      words: ['DESIGN IT.', 'BUILD IT.', 'LAUNCH IT.'],
      subtitle: 'Book a free discovery call. No commitment. We reply within 24 hours.',
      bookCall: 'Book a free call',
      sendMessage: 'Send a message',
    },
    footer: {
      tagline: 'RAFSAN · DIGITAL PRODUCT STUDIO',
      copyright: '©2026 · WORLDWIDE',
      studio: 'STUDIO',
      connect: 'CONNECT',
      contact: 'CONTACT',
      insights: 'Insights',
      privacy: 'PRIVACY',
      terms: 'TERMS',
      backToTop: 'BACK TO TOP ↑',
    },
    chat: {
      label: 'Chat with Rafsan',
      title: 'Rafsan assistant',
      body: 'Our assistant is coming soon. For now, book a free call on WhatsApp or send us a message.',
      bookCall: 'Book a free call',
      sendMessage: 'Send a message',
    },
    contactPage: {
      eyebrow: 'CONTACT',
      title: "Let's talk about your project.",
      subtitle: 'Book a free discovery call or send us a message. No commitment — we reply within 24 hours.',
      callTitle: 'Free 30-min discovery call',
      callDesc: 'Walk us through your idea, timeline, and goals. Leave with a clear roadmap.',
      callBtn: 'Book on Calendly',
      whatsappTitle: 'Message on WhatsApp',
      whatsappDesc: 'Have a quick question? Reach Rafsan directly for a fast response.',
      whatsappBtn: 'Open WhatsApp',
      formTitle: 'Send us a message',
      nameLabel: 'Name *',
      emailLabel: 'Email *',
      companyLabel: 'Company / project name *',
      typeLabel: 'Project type *',
      typePlaceholder: 'Choose…',
      types: ['Website', 'Mobile app', 'SaaS', 'Dashboard', 'Other'],
      messageLabel: 'Message *',
      messagePlaceholder:
        "Tell us a bit about your project: what you want to build and when you'd like to launch.",
      preferredLabel: 'Preferred contact',
      consent:
        'I agree that Rafsan uses my details to reply to me, as described in the privacy policy.',
      submit: 'Send my project',
      sentTitle: 'Message received!',
      sentBody: 'Thank you for reaching out. Rafsan will review your project and reply within 24 hours.',
    },
    aboutPage: {
      eyebrow: 'ABOUT RAFSAN',
      title: 'A focused digital product studio built for founders.',
      subtitle:
        'No bloated account managers, no handoff chaos. You work directly with the founder from strategy and UX to development and launch.',
      storyTitle: 'Why we built Rafsan Studio',
      storyP1:
        'Most founders get stuck bouncing between freelancers for branding, UI, development, and SEO — wasting months and ending up with a fragmented product.',
      storyP2:
        'At Rafsan, one tight senior studio handles the complete journey: discovery, UX flows, interface design, clean code, SEO, and post-launch care.',
      values: [
        {
          num: '01',
          title: 'Direct founder collaboration',
          desc: 'Every decision is made directly with the person crafting your product — fast feedback, zero telephone game.',
        },
        {
          num: '02',
          title: 'Designed for outcomes',
          desc: 'Aesthetics matter, but ranking on Google, converting visitors, and retaining users matter even more.',
        },
        {
          num: '03',
          title: 'Long-term partnership',
          desc: 'We stay after launch with Rafsan Care so your product stays fast, secure, and continuously improving.',
        },
      ],
    },
  },
  fr: {
    metaTitle: 'rafsan01 — Towfiqul Rafsan | Développeur Full Stack & Build Studio',
    nav: {
      home: 'Accueil',
      work: 'Projets',
      services: 'Services',
      about: 'À propos',
      contact: 'Contact',
      bookCall: 'Réserver un appel',
      menu: 'Menu',
      close: 'Fermer',
    },
    hero: {
      prefix: "De l'idée",
      to: 'au',
      words: ['Lancement.', 'SaaS.', 'Site web.', 'Mobile.', 'Produit.'],
      subtitle:
        "Nous concevons et développons des sites web, applications, SaaS et dashboards, de l'idée au lancement. Pensés pour être visibles sur Google et attirer des clients.",
      bookCall: 'Réserver un appel gratuit',
      viewWork: 'Voir nos projets',
    },
    clientsLabel: 'MARQUES QUE NOUS AVONS ACCOMPAGNÉES',
    work: {
      eyebrow: 'PROJETS SÉLECTIONNÉS',
      title: 'De vrais produits pour de vrais clients.',
      subtitle:
        'Plus des explorations design qui montrent notre approche. Chaque carte ouvre une étude de cas complète.',
      viewAll: 'Voir tous les projets',
      openCase: "Ouvrir l'étude de cas",
      backToWork: 'Retour aux projets',
      projects: [
        {
          slug: 'weblix',
          title: 'Weblix Agency',
          subtitle: 'Agence digitale pour le médical',
          year: '2023',
          category: 'Site web · Marque · SEO',
          thumbs: [
            './assets/showcase/watch24bd.jpg',
            './assets/showcase/appiex.jpg',
            './assets/showcase/mamunwifi.jpg',
          ],
          summary:
            'Un site web à forte conversion et un système de marque pensés pour une agence digitale dédiée aux cliniques médicales.',
          deliverables: ['Identité visuelle', 'Architecture UX', 'Design UI', 'Développement Web', 'SEO technique'],
          metrics: [
            { label: 'Conversion leads', value: '+64%' },
            { label: 'Score Lighthouse', value: '99/100' },
            { label: 'Délai', value: '4 semaines' },
          ],
          challenge:
            'Les cliniques médicales recherchent une crédibilité immédiate. Weblix avait besoin de inspirer confiance dès le premier écran.',
          solution:
            'Rafsan a créé une identité claire et rassurante, accompagnée de pages rapides optimisées pour Google.',
        },
        {
          slug: 'foliofa',
          title: 'Foliofa',
          subtitle: 'SaaS de facturation & app mobile',
          year: '2026',
          category: 'SaaS · App Mobile · Marque',
          thumbs: [
            './assets/showcase/games/ludo.jpg',
            './assets/showcase/games/taash.jpg',
            './assets/showcase/games/chess.jpg',
          ],
          summary:
            'UX, tableau de bord web, application mobile et identité de marque pour un SaaS de facturation moderne.',
          deliverables: ['Stratégie produit', 'UX/UI SaaS Web', 'UI App Mobile', 'Design System', 'Marque'],
          metrics: [
            { label: 'Onboarding', value: '-52%' },
            { label: 'Écrans conçus', value: '140+' },
            { label: 'Plateformes', value: 'Web & Mobile' },
          ],
          challenge:
            'Rendre la facturation fluide et rapide en moins de 30 secondes sur ordinateur comme sur mobile.',
          solution:
            'Rafsan a conçu un design system cohérent et des parcours simplifiés avec suivi de trésorerie en temps réel.',
        },
        {
          slug: 'bloodlink',
          title: 'BloodLink',
          subtitle: 'Concept app de don de sang',
          year: '2025',
          category: 'App Mobile · HealthTech',
          thumbs: [
            './assets/showcase/ismailai.jpg',
            './assets/hero/hero-02.jpg',
            './assets/hero/hero-04.jpg',
          ],
          summary:
            'Une application mobile connectant les urgences hospitalières aux donneurs compatibles à proximité.',
          deliverables: ['Recherche UX', 'Parcours utilisateurs', 'UI Mobile', 'Prototype interactif'],
          metrics: [
            { label: 'Parcours urgence', value: '3 clics' },
            { label: 'Accessibilité', value: 'WCAG AA' },
            { label: 'Sprint design', value: '2 semaines' },
          ],
          challenge:
            'Réduire la friction en situation critique où chaque seconde compte.',
          solution:
            'Rafsan a imaginé un fil d’alertes clair avec filtrage par groupe sanguin et guidage immédiat.',
        },
        {
          slug: 'lumio-ai',
          title: 'Lumio AI',
          subtitle: 'Concept SaaS frontend IA',
          year: '2024',
          category: 'AI SaaS · Web App',
          thumbs: [
            './assets/hero/hero-03.jpg',
            './assets/showcase/timedune.jpg',
            './assets/hero/hero-09.jpg',
          ],
          summary:
            'Design produit et landing page futuriste pour un espace de développement frontend assisté par IA.',
          deliverables: ['Direction artistique', 'Landing Page UI', 'Workspace UI', 'Design Tokens'],
          metrics: [
            { label: 'Composants', value: '85+' },
            { label: 'Thème', value: 'Dark + Néon' },
            { label: 'Démo live', value: 'Incluse' },
          ],
          challenge:
            'Se démarquer dans l’écosystème des outils IA développeurs avec une précision tactile unique.',
          solution:
            'Rafsan a combiné des surfaces sombres profondes avec des accents lumineux et une prévisualisation fluide.',
        },
      ],
    },
    services: {
      eyebrow: 'SERVICES',
      title: "Un studio. Un processus. De l'idée au lancement.",
      subtitle: 'Chaque produit est pensé pour apporter des résultats, pas seulement pour être beau.',
      explore: 'Explorer les services',
      whatWeBuild: 'CE QUE NOUS CONSTRUISONS',
      buildTypes: ['Sites web', 'Apps mobiles', 'SaaS', 'Dashboards', 'E-commerce'],
      items: [
        {
          num: '01',
          slug: 'idea-strategy',
          title: 'Idée & Stratégie',
          subtitle: 'Découverte produit',
          description: 'Nous transformons votre idée en un plan clair avant de construire.',
          tags: ['Recherche', 'Roadmap', 'MVP'],
          preview: './assets/services/idea.webp',
          deliverables: ['Audit marché', 'Priorisation MVP', 'Roadmap claire'],
        },
        {
          num: '02',
          slug: 'ux',
          title: 'UX',
          subtitle: 'Expérience utilisateur',
          description: 'Nous comprenons vos utilisateurs pour rendre votre produit évident dès le premier clic.',
          tags: ['Parcours', 'Wireframes', 'Prototype'],
          preview: './assets/services/ux.webp',
          deliverables: ['Architecture', 'Wireframes', 'Prototype cliquable'],
        },
        {
          num: '03',
          slug: 'ui-brand',
          title: 'UI & Marque',
          subtitle: 'Interface & identité',
          description:
            'Une interface moderne et une identité claire pour inspirer confiance dès le premier jour.',
          tags: ['Design UI', 'Identité', 'Design system'],
          preview: './assets/services/ui.webp',
          deliverables: ['Direction visuelle', 'UI responsive', 'Système Figma'],
        },
        {
          num: '04',
          slug: 'development',
          title: 'Développement',
          subtitle: 'Frontend · Backend · API',
          description: 'Nous développons votre produit, rapide, fiable et prêt à évoluer.',
          tags: ['Frontend', 'Backend', 'API', 'CMS'],
          highlightTag: 'Chatbot IA inclus',
          preview: './assets/services/dev.webp',
          deliverables: ['React / Next.js / Webflow', 'API & base de données', 'Chatbot IA 24/7'],
        },
        {
          num: '05',
          slug: 'security-speed',
          title: 'Sécurité & Vitesse',
          subtitle: 'Rapide & protégé',
          description: 'Votre site charge vite et reste protégé.',
          tags: ['SSL', 'Sauvegardes', 'Performance'],
          preview: './assets/services/security.webp',
          deliverables: ['Certificat SSL', 'Backups quotidiens', 'Optimisation CDN'],
        },
        {
          num: '06',
          slug: 'launch',
          title: 'Lancement & Suivi',
          subtitle: 'Hébergement · Maintenance · Support',
          description: 'Nous lançons votre produit et nous en prenons soin ensuite.',
          tags: ['Hébergement', 'Mises à jour', 'Support'],
          preview: './assets/services/launch.webp',
          deliverables: ['Déploiement fluide', 'Mises à jour', 'Support direct'],
        },
      ],
    },
    process: {
      eyebrow: 'EXPERTISE.',
      title: 'Ce que je crée, et ce qui le prouve.',
      subtitle: 'Développement frontend, compétences clés, projets en ligne et certificats vérifiés.',
      link: 'Voir le portfolio',
      steps: [
        {
          num: '01',
          title: 'Développement Frontend.',
          description: 'Interfaces responsives et précises avec React, Next.js, TypeScript et CSS moderne.',
          icon: 'dev',
        },
        {
          num: '02',
          title: 'Compétences Clés.',
          description: 'Tailwind CSS, Framer Motion, WebGL, Lenis smooth scroll, API REST et Git.',
          icon: 'ui',
        },
        {
          num: '03',
          title: 'Projets Publiés.',
          description: 'Sites clients, SaaS et applications déployés sur Vercel, Netlify et GitHub.',
          icon: 'launch',
        },
        {
          num: '04',
          title: 'Certificats.',
          description: 'Google UX Design (Coursera · 2025) & 1ère place Design & Dev Hackathon.',
          icon: 'seo',
        },
      ],
    },
    founder: {
      eyebrow: 'LE FONDATEUR.',
      available: 'Disponible pour de nouveaux projets.',
      hello: 'Bonjour,',
      imName: 'je suis Rafsan.',
      role: 'Fondateur & Lead Full Stack Developer chez Rafsan.',
      bio: "Plus de 3 ans d'expérience en React, Next.js, TypeScript, Node.js, Firebase, applications mobiles Kotlin, expériences 3D Three.js et protocoles NFC/RFID. Orienté architecture propre, fluidité et performance.",
      bookCall: 'Réserver un appel gratuit',
      moreAbout: 'En savoir plus sur Rafsan',
      toolsLabel: 'OUTILS QUE NOUS UTILISONS.',
    },
    testimonials: {
      eyebrow: 'TÉMOIGNAGES',
      viewProject: 'Voir le projet',
      items: [
        {
          id: 'watch24bd',
          name: 'Watch24BD Team',
          role: 'WATCH24BD · WWW.WATCH24BD.COM',
          quote:
            "Rafsan built the entire Watch24BD storefront and mobile admin workflow from the ground up. Fast loading, clean brand filtering, and effortless order management on every device.",
          avatar: './assets/brands/watch24bd.png',
          projectSlug: 'watch24bd-web',
        },
        {
          id: 'weblix',
          name: 'Fondateurs Weblix',
          role: 'FONDATEURS WEBLIX · WEBLIX AGENCY',
          quote:
            "Processus clair, livraison rapide et un design qui parle aux cliniques. Rafsan a transformé notre idée en un site que nous sommes fiers d'envoyer à chaque client.",
          avatar: './assets/testimonials/weblix.webp',
          projectSlug: 'weblix',
        },
        {
          id: 'aziz',
          name: 'Aziz Hajouj',
          role: 'AZIZ HAJOUJ · FONDATEUR, FOLIOFA',
          quote:
            "Un partenaire qui pense comme un product owner. Rafsan a façonné l'UX, l'interface et la marque de Foliofa, sur web et mobile, avec une qualité inattendue.",
          avatar: './assets/testimonials/aziz.webp',
          projectSlug: 'foliofa',
        },
        {
          id: 'yassine',
          name: 'Yassine Janah',
          role: 'YASSINE JANAH · AVOCAT, BARREAU D’AGADIR',
          quote:
            "Professionnel du début à la fin. Rafsan a écouté attentivement, livré à temps et créé un site web que je suis fier de partager avec mes clients.",
          avatar: './assets/testimonials/yassine.webp',
        },
      ],
    },
    postLaunch: {
      beforeHighlight: 'Le lancement n’est que le début. Nous restons avec vous ',
      highlight: 'après le lancement,',
      afterHighlight:
        ' gardons votre produit rapide, sûr et à jour, et vous aidons à le faire grandir avec une stratégie adaptée.',
      careEyebrow: 'RAFSAN CARE',
      careTitle: 'Nous ne disparaissons pas après le lancement.',
      careBody:
        "Hébergement, mises à jour et support gérés par la même équipe qui a construit votre produit.",
      carePills: ['Hébergement', 'Maintenance', 'Mises à jour', 'Sécurité', 'Support'],
      careBefore: [
        { label: 'Hébergement', status: 'Configuration' },
        { label: 'Mises à jour', status: 'En attente' },
        { label: 'Scan sécurité', status: 'En cours' },
        { label: 'Sauvegarde', status: 'Planifiée' },
        { label: 'Support', status: 'Nouveau' },
      ],
      careAfter: [
        { label: 'Hébergement', status: 'En ligne' },
        { label: 'Mises à jour', status: 'Installées' },
        { label: 'Sécurité', status: 'Protégée' },
        { label: 'Sauvegarde', status: 'Terminée' },
        { label: 'Support', status: 'Répondu' },
      ],
      marketingEyebrow: 'Optionnel · Sur mesure',
      marketingTitle: 'Stratégie Marketing',
      marketingBody: 'Une stratégie construite pour votre produit, vos objectifs et votre budget.',
      marketingNote: 'Parlez-en lors de votre appel.',
      newLead: 'Nouveau lead',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Questions des fondateurs.',
      subtitle: 'Une autre question ? Demandez à notre assistant ou écrivez-nous sur WhatsApp.',
      items: [
        {
          num: '01',
          question: 'Combien coûte un projet ?',
          answer:
            'Chaque projet est sur mesure. Nous partageons un devis clair après notre premier appel, selon vos objectifs.',
        },
        {
          num: '02',
          question: 'Combien de temps cela prend-il ?',
          answer:
            "Cela dépend du produit. Nous vous donnons un planning précis après l'appel de découverte.",
        },
        {
          num: '03',
          question: "Travaillez-vous à l'international ?",
          answer:
            'Oui. Nous accompagnons des clients dans le monde entier, en anglais, français et arabe.',
        },
        {
          num: '04',
          question: 'Ajoutez-vous un chatbot IA au site ?',
          answer:
            'Oui. Il répond à vos clients et réserve des rendez-vous automatiquement, 24h/24 et 7j/7.',
        },
        {
          num: '05',
          question: 'Proposez-vous un suivi après le lancement ?',
          answer:
            'Oui. Rafsan Care couvre hébergement, maintenance, mises à jour, sécurité et support.',
        },
      ],
    },
    banner: {
      left: 'Rafsan',
      right: 'Studio',
      leftTag: 'STUDIO DE PRODUITS DIGITAUX',
      rightTag: "DE L'IDÉE AU LANCEMENT",
    },
    finalCta: {
      badgeText: 'Marques accompagnées',
      line1: 'UNE IDÉE ?',
      line2Prefix: 'ALLONS LA',
      words: ['DESIGNER.', 'CONSTRUIRE.', 'LANCER.'],
      subtitle: 'Réservez un appel découverte gratuit. Sans engagement. Réponse sous 24h.',
      bookCall: 'Réserver un appel gratuit',
      sendMessage: 'Envoyer un message',
    },
    footer: {
      tagline: 'RAFSAN · STUDIO DE PRODUITS DIGITAUX',
      copyright: '©2026 · MONDE ENTIER',
      studio: 'STUDIO',
      connect: 'RÉSEAUX',
      contact: 'CONTACT',
      insights: 'Articles',
      privacy: 'CONFIDENTIALITÉ',
      terms: 'CONDITIONS',
      backToTop: 'HAUT DE PAGE ↑',
    },
    chat: {
      label: 'Discuter avec Rafsan',
      title: 'Assistant Rafsan',
      body: 'Notre assistant arrive bientôt. En attendant, réservez un appel gratuit sur WhatsApp ou envoyez-nous un message.',
      bookCall: 'Réserver un appel',
      sendMessage: 'Envoyer un message',
    },
    contactPage: {
      eyebrow: 'CONTACT',
      title: 'Parlons de votre projet.',
      subtitle: 'Réservez un appel découverte gratuit ou envoyez-nous un message. Réponse sous 24h.',
      callTitle: 'Appel découverte gratuit (30 min)',
      callDesc: 'Présentez votre idée, vos objectifs et vos délais. Repartez avec un plan clair.',
      callBtn: 'Réserver un créneau',
      whatsappTitle: 'Message sur WhatsApp',
      whatsappDesc: 'Une question rapide ? Contactez directement Rafsan.',
      whatsappBtn: 'Ouvrir WhatsApp',
      formTitle: 'Envoyer un message',
      nameLabel: 'Nom *',
      emailLabel: 'Email *',
      companyLabel: 'Entreprise / nom du projet *',
      typeLabel: 'Type de projet *',
      typePlaceholder: 'Choisir…',
      types: ['Site web', 'App mobile', 'SaaS', 'Dashboard', 'Autre'],
      messageLabel: 'Message *',
      messagePlaceholder:
        'Parlez-nous de votre projet : ce que vous souhaitez créer et votre date de lancement.',
      preferredLabel: 'Contact préféré',
      consent:
        "J'accepte que Rafsan utilise mes coordonnées pour me répondre conformément à la politique de confidentialité.",
      submit: 'Envoyer mon projet',
      sentTitle: 'Message envoyé !',
      sentBody: 'Merci pour votre message. Rafsan reviendra vers vous sous 24 heures.',
    },
    aboutPage: {
      eyebrow: 'À PROPOS DE RAFSAN',
      title: 'Un studio produit digital dédié aux fondateurs.',
      subtitle:
        "Pas d'intermédiaires inutiles. Vous travaillez directement avec le fondateur, de la stratégie jusqu'au lancement.",
      storyTitle: 'Pourquoi Rafsan Studio',
      storyP1:
        'Beaucoup de fondateurs perdent des mois à coordonner plusieurs prestataires entre branding, UX, développement et SEO.',
      storyP2:
        "Chez Rafsan, une seule équipe senior gère tout le parcours : découverte, UX, interface, code propre, SEO et suivi continu.",
      values: [
        {
          num: '01',
          title: 'Collaboration directe',
          desc: 'Vous échangez directement avec le fondateur qui conçoit votre produit.',
        },
        {
          num: '02',
          title: 'Orienté résultats',
          desc: 'Un beau design qui convertit vos visiteurs et se positionne sur Google.',
        },
        {
          num: '03',
          title: 'Partenariat durable',
          desc: 'Avec Rafsan Care, votre produit reste rapide, sécurisé et évolutif.',
        },
      ],
    },
  },
}

export const HERO_CARDS = [
  './assets/hero/hero-01.jpg',
  './assets/hero/hero-02.jpg',
  './assets/hero/hero-03.jpg',
  './assets/hero/hero-04.jpg',
  './assets/hero/hero-05.jpg',
  './assets/hero/hero-06.jpg',
  './assets/hero/hero-07.jpg',
  './assets/hero/hero-08.jpg',
  './assets/hero/hero-09.jpg',
  './assets/hero/hero-10.jpg',
]

export const CLIENT_LOGOS = [
  { name: 'Watch24BD', src: './assets/brands/watch24bd.png' },
  { name: 'Rafsan Studio', src: './assets/brands/r-arrow.png' },
  { name: 'TimeDune', src: './assets/brands/timedune.png' },
  { name: 'Watchshop BD', src: './assets/brands/watchshopbd.png' },
  { name: 'Rafsan Dev', src: './assets/brands/r-keyboard.png' },
  { name: 'Mamun Wifi', src: './assets/brands/mamun-wifi.png' },
  { name: 'Mohammadiya Pharmacy', src: './assets/brands/mohammadiya.png' },
  { name: 'Rafsan Design', src: './assets/brands/r-paint.png' },
  { name: 'Partner', src: './assets/brands/brand-a.png' },
  { name: 'Watch24BD', src: './assets/brands/watch24bd.png' },
  { name: 'Runo City', src: './assets/brands/r-uno.png' },
  { name: 'TimeDune', src: './assets/brands/timedune.png' },
]

export const CTA_TAG_LOGOS = [
  './assets/clients/tag-1.webp',
  './assets/clients/tag-2.webp',
  './assets/clients/tag-4.webp',
  './assets/clients/tag-8.webp',
]

export const CTA_STRIP_IMAGES = [
  './assets/cta/wall-01.jpg',
  './assets/cta/wall-02.jpg',
  './assets/cta/wall-03.jpg',
  './assets/cta/wall-04.jpg',
  './assets/cta/wall-05.jpg',
]
