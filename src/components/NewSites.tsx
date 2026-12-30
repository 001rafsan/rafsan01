import React, { useRef } from 'react'
import { ArrowRight, ExternalLink, Github } from 'lucide-react'
import { Locale, ProjectItem } from '../data/content'
import { FEATURED_SITES, GithubShowcaseProject } from '../data/githubProjects'
import { useHoverPan } from '../lib/useHoverPan'
import { SplitReveal } from './fx/SplitReveal'
import { Warp } from './fx/Warp'

type Select = (project: ProjectItem, source?: HTMLElement | null) => void

interface NewSitesProps {
  locale: Locale
  onSelectProject: Select
}

/** Link to a project page: plain clicks zoom into the picture, ctrl / middle clicks open a tab */
const CaseLink: React.FC<
  { project: GithubShowcaseProject; onOpen: () => void } & React.AnchorHTMLAttributes<HTMLAnchorElement>
> = ({ project, onOpen, children, ...rest }) => (
  <a
    {...rest}
    href={`#/project/${project.slug}`}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      onOpen()
    }}
  >
    {children}
  </a>
)

const Panel: React.FC<{ project: GithubShowcaseProject; index: number; isFr: boolean; onSelect: Select }> = ({
  project,
  index,
  isFr,
  onSelect,
}) => {
  const frame = useRef<HTMLDivElement>(null)
  const { image, handlers } = useHoverPan()
  const open = () => onSelect(project, frame.current)

  return (
    <article
      className="ns-panel"
      style={{ '--pj': project.accentColor, '--i': index } as React.CSSProperties}
      aria-labelledby={`ns-${project.slug}`}
    >
      <div className="ns-text">
        <p className="ns-tags">{project.category.replace(/·/g, '•')}</p>
        <h3 id={`ns-${project.slug}`} className="ns-title">
          {project.title}
        </h3>
        <p className="ns-summary">{project.summary}</p>
        <dl className="ns-facts">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dd>{m.value}</dd>
              <dt>{m.label}</dt>
            </div>
          ))}
        </dl>
        <div className="ns-links">
          <CaseLink project={project} onOpen={open} className="ns-open">
            {isFr ? 'Voir le projet' : 'View project'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </CaseLink>
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="ns-link">
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            {isFr ? 'Site en ligne' : 'Live site'}
          </a>
          <a href={project.repoUrl} target="_blank" rel="noreferrer" className="ns-link">
            <Github className="w-4 h-4" aria-hidden="true" />
            Code
          </a>
        </div>
      </div>

      {/* The same link as the button, so keyboards and screen readers skip this one */}
      <CaseLink project={project} onOpen={open} className="ns-view" tabIndex={-1} aria-hidden="true" {...handlers}>
        <div ref={frame} data-zoom={project.slug} className="wk-frame ns-frame">
          <img ref={image} src={project.thumbs[0]} alt="" loading="lazy" decoding="async" />
        </div>
        {project.shots && (
          <img className="ns-phone" src={project.shots.phone} alt="" loading="lazy" decoding="async" />
        )}
      </CaseLink>
    </article>
  )
}

/** Work page: one full-width panel per site, stacking over each other on large screens */
export const NewSites: React.FC<NewSitesProps> = ({ locale, onSelectProject }) => {
  const isFr = locale === 'fr'
  return (
    <section id="new-sites" className="pt-10 md:pt-14 pb-4 md:pb-8">
      <div className="mb-10 md:mb-12">
        <p className="font-mono-label text-[12px] tracking-[0.14em] uppercase text-[#6d28d9] mb-3">
          {isFr ? 'Nouveaux sites' : 'New websites'} · {FEATURED_SITES.length}
        </p>
        <SplitReveal
          as="h2"
          className="font-display font-medium text-[36px] md:text-[50px] leading-[1.04] tracking-[-0.035em] text-[#000000]"
        >
          {isFr ? 'Pharmacie, voyage, Bangladesh.' : 'Medicine, travel, Bangladesh.'}
        </SplitReveal>
        <p className="mt-4 text-[15px] leading-[1.65] text-[#4f5350] max-w-[620px]">
          {isFr
            ? 'Trois sites complets, en ligne, avec leur code sur GitHub. La pharmacie et l’agence de voyage sont des démos de design : rien n’est débité ni envoyé.'
            : 'Three complete sites, live, with their code on GitHub. The pharmacy and the travel agency are design demos, so nothing is charged or sent.'}
        </p>
      </div>
      <div className="ns-stack">
        {FEATURED_SITES.map((p, i) => (
          <Panel key={p.slug} project={p} index={i} isFr={isFr} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  )
}

const SmallCard: React.FC<{ project: GithubShowcaseProject; onSelect: Select }> = ({ project, onSelect }) => {
  const frame = useRef<HTMLDivElement>(null)
  const { image, handlers } = useHoverPan()
  return (
    <CaseLink project={project} onOpen={() => onSelect(project, frame.current)} className="wk-card" {...handlers}>
      <div ref={frame} data-zoom={project.slug} className="wk-frame">
        <img ref={image} src={project.thumbs[0]} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="mt-4 font-display font-medium text-[21px] md:text-[23px] leading-[1.15] tracking-[-0.03em] text-[#000000]">
        {project.title}
      </div>
      <p className="mt-1 text-[14.5px] leading-snug text-[#4f5350]">{project.subtitle}</p>
    </CaseLink>
  )
}

/** Home page: the same three sites in one row under the folders */
export const NewSitesRow: React.FC<NewSitesProps> = ({ locale, onSelectProject }) => (
  <div className="mt-14 md:mt-16">
    <h3 className="font-display font-medium text-[26px] md:text-[32px] leading-[1.1] tracking-[-0.035em] text-[#000000] mb-6 md:mb-7">
      {locale === 'fr' ? 'Nouveaux sites' : 'New websites'}
    </h3>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 lg:gap-x-8 gap-y-10">
      {FEATURED_SITES.map((p) => (
        <Warp key={p.slug}>
          <SmallCard project={p} onSelect={onSelectProject} />
        </Warp>
      ))}
    </div>
  </div>
)
