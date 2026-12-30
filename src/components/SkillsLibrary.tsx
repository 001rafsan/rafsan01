import React, { useMemo, useState } from 'react'
import { ArrowUpRight, Check, Copy, Search, X } from 'lucide-react'
import { Locale } from '../data/content'
import library from '../data/skills.json'
import { SplitReveal } from './fx/SplitReveal'

/**
 * The 100 skills of github.com/001rafsan/agent-skills, by category and searchable.
 * The list is the repository's own skills.json: after changing skills there, copy that file
 * to src/data/skills.json.
 */
interface Skill {
  name: string
  title: string
  description: string
  scripts?: string[]
}
interface Category {
  id: string
  name: string
  about: string
  skills: Skill[]
}

const CATEGORIES = library.categories as Category[]
const ALL = CATEGORIES.flatMap((c) => c.skills)
const REPO = 'https://github.com/001rafsan/agent-skills'
const COMMAND = 'npx skills add 001rafsan/agent-skills'

/** What it does; the "Use when ..." half is written for the AI agent and stays in the repository */
const short = (s: Skill) => s.description.split(/ Use (?:when|before|after|while|for|on|at|it) /)[0]

export const SkillsLibrary: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isFr = locale === 'fr'
  const [open, setOpen] = useState(CATEGORIES[0].id)
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const category = CATEGORIES.find((c) => c.id === open) || CATEGORIES[0]
  const shown = useMemo(() => {
    if (!words.length) return category.skills
    return ALL.filter((s) => {
      const text = `${s.name} ${s.title} ${s.description}`.toLowerCase()
      return words.every((w) => text.includes(w))
    })
  }, [category, words.join(' ')])

  const copy = () => {
    navigator.clipboard?.writeText(COMMAND).then(
      () => {
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1800)
      },
      () => {}
    )
  }

  return (
    <section id="skills-library" className="pt-10 md:pt-14 pb-4 md:pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-7 items-end mb-10 md:mb-12">
        <div className="lg:col-span-7">
          <p className="font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-3">
            {isFr ? 'Bibliothèque' : 'Skills library'} · {ALL.length}
          </p>
          <SplitReveal
            as="h2"
            className="font-display font-medium text-[36px] md:text-[50px] leading-[1.04] tracking-[-0.035em] text-[#000000]"
          >
            {isFr ? '100 skills pour agents IA.' : '100 skills for AI agents.'}
          </SplitReveal>
          <p className="mt-4 text-[15px] leading-[1.65] text-[#4f5350] max-w-[560px]">
            {isFr
              ? 'Des modes d’emploi courts que Claude Code et d’autres agents suivent pas à pas : interface, 3D, sécurité, jeux, bangla. Licence MIT.'
              : 'Short working instructions that Claude Code and other agents follow step by step: interface, 3D, security, games, Bangla. MIT licence.'}
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-3">
          <button type="button" onClick={copy} className="sk-command" aria-label={`Copy: ${COMMAND}`}>
            <code>{COMMAND}</code>
            {copied ? <Check className="w-4 h-4 shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
          </button>
          <div className="sk-search">
            <Search className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
              placeholder={isFr ? 'Chercher : contrast, bangla, dice…' : 'Search: contrast, bangla, dice…'}
              aria-label={isFr ? 'Chercher un skill' : 'Search the skills'}
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label={isFr ? 'Effacer' : 'Clear search'}>
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-6">
        <div className="lg:col-span-4">
          <div className="sk-cats" role="group" aria-label={isFr ? 'Catégories' : 'Categories'}>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={!words.length && c.id === category.id}
                onClick={() => {
                  setQuery('')
                  setOpen(c.id)
                }}
              >
                <span>{c.name}</span>
                <span className="sk-count">{c.skills.length}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-8">
          <p className="sk-about" aria-live="polite">
            {words.length
              ? shown.length
                ? `${shown.length} ${isFr ? 'sur' : 'of'} ${ALL.length}`
                : isFr
                ? 'Aucun skill trouvé. Essayez un mot plus court.'
                : 'No skill found. Try a shorter word.'
              : category.about}
          </p>
          <ul className="sk-list">
            {shown.map((s) => (
              <li key={s.name}>
                <a href={`${REPO}/blob/main/skills/${s.name}/SKILL.md`} target="_blank" rel="noreferrer">
                  <span className="sk-name">
                    {s.title}
                    {s.scripts && <span className="sk-script">{isFr ? 'avec script' : 'with script'}</span>}
                  </span>
                  <span className="sk-text">{short(s)}</span>
                  <ArrowUpRight className="sk-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default SkillsLibrary
