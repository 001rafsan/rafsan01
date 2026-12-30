import { GITHUB_PROJECTS, GithubShowcaseProject } from '../data/githubProjects'
import library from '../data/skills.json'
import type { RouteId } from '../components/Navbar'
import type { WorkCategory } from '../components/WorkPage'

/**
 * Search over everything on the site: projects, the 100 skills and the pages.
 * Works in the browser on data the site already has, so there is no server and nothing is sent anywhere.
 *
 * HOW TO EDIT
 *  - a word finds nothing it should: add it to a line in SAME (words that mean the same)
 *  - a project should answer to another name: add the name to PROJECT_WORDS
 */
export interface Skill {
  name: string
  title: string
  description: string
  scripts?: string[]
}
export interface SkillCategory {
  id: string
  name: string
  about: string
  skills: Skill[]
}

export const SKILL_CATEGORIES = library.categories as SkillCategory[]
export const SKILLS = SKILL_CATEGORIES.flatMap((c) => c.skills)
export const SKILLS_REPO = 'https://github.com/001rafsan/agent-skills'
export const skillUrl = (s: Skill) => `${SKILLS_REPO}/blob/main/skills/${s.name}/SKILL.md`
/** What it does; the "Use when ..." half is written for the AI agent and stays in the repository */
export const skillText = (s: Skill) => s.description.split(/ Use (?:when|before|after|while|for|on|at|it) /)[0]

export interface SitePage {
  title: string
  text: string
  words: string
  route: RouteId
  anchor?: string
  category?: WorkCategory
}

const PAGES: SitePage[] = [
  { title: '100 skills in one place', text: 'The whole library, by category', words: 'skills library agent ai list all স্কিল', route: 'work', category: 'skills' },
  { title: 'All projects', text: 'Everything on the Work page', words: 'work projects portfolio all kaj কাজ প্রজেক্ট', route: 'work', category: 'all' },
  { title: 'Websites', text: 'Shops, travel, shipping, lessons, dashboards', words: 'website sites web ওয়েবসাইট', route: 'work', category: 'website' },
  { title: 'Games', text: '31 RUNO games and Nib Knockout', words: 'game games play khela গেম খেলা', route: 'work', category: 'game' },
  { title: 'Mobile apps', text: 'Admin panel, keyboard, NFC payments', words: 'mobile app apps android phone মোবাইল অ্যাপ', route: 'work', category: 'mobile' },
  { title: 'Services', text: 'What Rafsan can build for you', words: 'services service offer price cost দাম সার্ভিস সেবা', route: 'services' },
  { title: 'About Rafsan', text: 'Who is behind the work', words: 'about towfiqul rafsan bio experience পরিচয়', route: 'about' },
  { title: 'Contact', text: 'Book a call or send a message', words: 'contact hire email whatsapp call message book jogajog যোগাযোগ', route: 'contact' },
]

export const SKILLS_PAGE = PAGES[0]

/** Other names people type for a project, Bangla and Banglish included */
const PROJECT_WORDS: Record<string, string> = {
  'mohammadiya-pharmacy': 'pharmacy farmesi farmacy medicine oshudh osudh ousodh prescription doctor health ফার্মেসি ফার্মেসী ঔষধ ওষুধ মোহাম্মদিয়া',
  'tepantor-travel': 'travel tour flight ticket visa hotel plane biman bhromon তেপান্তর টেপান্তর ভ্রমণ ভিসা টিকিট বিমান',
  'mohona-bangladesh': 'travel tourism tour guide bangladesh bhromon porjoton mohona sundarbans sylhet মোহনা বাংলাদেশ ভ্রমণ পর্যটন',
  'nongor': 'shipping ship export import cargo freight container port chattogram chittagong jahaj bondor amdani roptani customs truck নোঙর জাহাজ বন্দর আমদানি রপ্তানি চট্টগ্রাম কন্টেইনার',
  'shuru-academy-diu': 'education course lesson class study cse diu daffodil university student shop pdf notes porashona shikkha শুরু একাডেমি পড়াশোনা শিক্ষা কোর্স ক্লাস নোট',
  'watch24bd-web': 'watch ghori shop store ঘড়ি দোকান',
  'watch24bd-admin': 'watch ghori shop orders stock ঘড়ি',
  'watch24bd-media-cdn': 'images pictures ghori',
  'timedune-web': 'watch ghori shop ঘড়ি',
  'mamunwifi-web': 'internet broadband isp wifi ইন্টারনেট ওয়াইফাই',
  'rboard-keyboard': 'bangla typing bengali বাংলা কীবোর্ড কিবোর্ড',
  'rafsanpay-mobile': 'payment money taka wallet bkash nagad টাকা পেমেন্ট',
  'rafsanpay-nfc-feature': 'payment money taka wallet টাকা পেমেন্ট',
  'nfc-card-inspector': 'card reader rfid',
  'agent-skills-registry': 'skills claude agent ai স্কিল',
  'rafsan-tab-extension': 'chrome browser new tab wallpaper clock',
  'runo-chess': 'daba দাবা',
  'runo-ludo': 'লুডু লুডো dice',
  'runo-cards': 'callbridge tash তাস কার্ড',
  'runo-no-mercy': 'uno card ইউনো',
  'runo-carrom': 'carom karom ক্যারম',
  'runo-cricket': 'ক্রিকেট',
  'runo-qwicket': 'ক্রিকেট',
  'runo-unocricket': 'ক্রিকেট',
  'runo-football': 'soccer ফুটবল',
  'runo-racing': 'car gari race গাড়ি রেস',
  'runo-drive': 'car bike gari racing driving গাড়ি',
  'runo-pool': 'billiard snooker',
  'runo-katakuti': 'tic tac toe কাটাকুটি',
  'runo-sholo': 'ষোলগুটি',
  'runo-block': 'minecraft blocks',
  'runo-battle': 'shooter gun fps',
  'runo-dash': 'runner temple run',
  'runo-goyenda': 'detective গোয়েন্দা',
  'runo-halum': 'bagh tiger goat বাঘ',
  'runo-board': 'monopoly',
  'runo-danob': 'pokemon monster',
  'runo-gulti': 'angry birds slingshot',
}

/** Each line: words that find the same things. Words after > are found too, but do not lead back. */
const SAME = [
  'color colour colors colours palette rong rang রং রঙ কালার',
  'contrast readable readability',
  'font fonts typography type typeface lekha ফন্ট',
  'gray grey',
  'dark night অন্ধকার ডার্ক',
  'license licence',
  'motion animation animations animate animated অ্যানিমেশন এনিমেশন',
  '3d threejs webgl থ্রিডি',
  'button buttons cta বাটন',
  'popup modal dialog dialogs পপআপ',
  'form forms input inputs ফর্ম',
  'search find khoj সার্চ খোঁজ',
  'table grid টেবিল',
  'menu nav navbar navigation মেনু',
  'image images photo photos picture pictures chobi ছবি',
  'icon icons আইকন',
  'phone mobile responsive touch মোবাইল ফোন',
  'speed fast performance slow optimize optimise স্পিড',
  'bug bugs error errors debug fix বাগ',
  'test tests testing qa টেস্ট',
  'security secure safe hack নিরাপত্তা সিকিউরিটি',
  'login signin auth authentication লগইন > session password',
  'database db sql postgres postgresql supabase ডাটাবেস ডাটাবেজ',
  'payment payments pay পেমেন্ট > checkout',
  'bkash nagad sslcommerz stripe বিকাশ নগদ > payment checkout',
  'bangla bengali bilingual বাংলা',
  'banglish transliteration বাংলিশ',
  'seo এসইও > google meta sitemap',
  'accessibility accessible a11y wcag > contrast keyboard reader',
  'multiplayer online rooms friends অনলাইন',
  'random shuffle luck > dice',
  'game games khela গেম খেলা',
  'website websites site ওয়েবসাইট',
  'shop store ecommerce dokan দোকান',
  'deploy publish launch release live',
  'review reviews রিভিউ',
  'client customer handover ক্লায়েন্ট',
]

const split = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFC')
    // Next.js, sign-in and e-commerce are one word each, however they are typed
    .replace(/\.js\b/g, 'js')
    .replace(/\b(sign|log|check)[ -](in|out)\b/g, '$1$2')
    .replace(/\be-/g, 'e')
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean)

const same = new Map<string, Set<string>>()
for (const line of SAME) {
  const [group, further = []] = line.split('>').map(split)
  for (const w of group) same.set(w, new Set([...(same.get(w) || []), ...group.filter((g) => g !== w), ...further]))
}

/** Little words that say nothing about what is wanted */
const NOISE = new Set('a an and the for of to in on with my me i is it how do need want show please er ta ti jonno diye'.split(' '))

interface Doc<T> {
  item: T
  /** Weighted word lists, best first */
  fields: [number, string[]][]
}

const projectDocs: Doc<GithubShowcaseProject>[] = GITHUB_PROJECTS.map((p) => ({
  item: p,
  fields: [
    [10, split(p.title)],
    [8, split(PROJECT_WORDS[p.slug] || '')],
    [6, split(`${p.subtitle} ${p.category} ${p.workCategory}`)],
    [3, split(`${p.summary} ${p.deliverables.join(' ')}`)],
  ],
}))

const skillDocs: Doc<Skill>[] = SKILL_CATEGORIES.flatMap((c) =>
  c.skills.map((s) => ({
    item: s,
    fields: [
      [10, split(`${s.title} ${s.name}`)],
      [5, split(`${c.name} skill skills`)],
      [4, split(skillText(s))],
      [2, split(s.description)],
    ] as [number, string[]][],
  }))
)

const pageDocs: Doc<SitePage>[] = PAGES.map((p) => ({
  item: p,
  fields: [
    [10, split(p.title)],
    [8, split(p.words)],
    [3, split(p.text)],
  ],
}))

const ALL_DOCS: Doc<unknown>[] = [...projectDocs, ...skillDocs, ...pageDocs]

/** At most `max` letters added, missing, swapped or wrong */
const near = (a: string, b: string, max: number) => {
  if (Math.abs(a.length - b.length) > max) return false
  let before: number[] = []
  let row = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const next = [i]
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1)
    }
    before = row
    row = next
  }
  return row[b.length] <= max
}

/** Spelling mistakes allowed in a word this long */
const slips = (word: string) => (word.length > 7 ? 2 : 1)

const hit = (word: string, term: string) => {
  if (word === term) return 1
  if (word.startsWith(term)) return 0.75
  return term.length > 4 && word.includes(term) ? 0.4 : 0
}

const best = (doc: Doc<unknown>, test: (word: string) => number) => {
  let top = 0
  for (const [weight, words] of doc.fields) {
    for (const w of words) top = Math.max(top, weight * test(w))
  }
  return top
}

interface Term {
  word: string
  others: string[]
  /** No page, project or skill has this word: allow a spelling mistake */
  loose: boolean
}

const readQuery = (query: string): Term[] => {
  const all = split(query)
  const useful = all.filter((w) => !NOISE.has(w))
  return [...new Set(useful.length ? useful : all)].map((typed) => {
    const known = same.has(typed) || ALL_DOCS.some((d) => best(d, (w) => hit(w, typed)) > 0)
    const meant = known || typed.length < 5 ? undefined : [...same.keys()].find((k) => near(k, typed, slips(typed)))
    const word = meant || typed
    return { word, others: [...(same.get(word) || [])], loose: !known && !meant && typed.length > 3 }
  })
}

const scoreTerm = (doc: Doc<unknown>, t: Term) =>
  t.loose
    ? best(doc, (w) => (near(w, t.word, slips(t.word)) ? 0.5 : 0))
    : Math.max(
        best(doc, (w) => hit(w, t.word)),
        t.others.length ? 0.6 * best(doc, (w) => (t.others.includes(w) ? 1 : 0)) : 0
      )

export interface Hit<T> {
  item: T
  score: number
}

const rank = <T,>(docs: Doc<T>[], terms: Term[], needAll: boolean): Hit<T>[] =>
  docs
    .map((d) => {
      const scores = terms.map((t) => scoreTerm(d, t))
      const ok = needAll ? scores.every(Boolean) : scores.some(Boolean)
      return { item: d.item, score: ok ? scores.reduce((a, b) => a + b, 0) : 0 }
    })
    .filter((h) => h.score > 0)
    .sort((a, b) => b.score - a.score)

export interface SearchResult {
  projects: Hit<GithubShowcaseProject>[]
  skills: Hit<Skill>[]
  pages: Hit<SitePage>[]
  total: number
  /** Nothing has every word, so these have at least one of them */
  partial: boolean
}

export const searchSite = (query: string): SearchResult => {
  const terms = readQuery(query)
  const run = (needAll: boolean): SearchResult => {
    const projects = rank(projectDocs, terms, needAll)
    const skills = rank(skillDocs, terms, needAll)
    const pages = rank(pageDocs, terms, needAll)
    return { projects, skills, pages, total: projects.length + skills.length + pages.length, partial: !needAll }
  }
  if (!terms.length) return { projects: [], skills: [], pages: [], total: 0, partial: false }
  const full = run(true)
  return full.total || terms.length < 2 ? full : run(false)
}

export const searchSkills = (query: string): Skill[] => {
  const terms = readQuery(query)
  if (!terms.length) return []
  const full = rank(skillDocs, terms, true)
  return (full.length || terms.length < 2 ? full : rank(skillDocs, terms, false)).map((h) => h.item)
}

/** Cuts `text` into pieces and says which of them are what was typed */
export const markHits = (text: string, query: string): { text: string; hit: boolean }[] => {
  const words = split(query).filter((w) => w.length > 1 && !NOISE.has(w))
  if (!words.length) return [{ text, hit: false }]
  const escaped = words.sort((a, b) => b.length - a.length).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  return text
    .split(new RegExp(`(${escaped.join('|')})`, 'giu'))
    .filter(Boolean)
    .map((part) => ({ text: part, hit: words.includes(part.toLowerCase()) }))
}
