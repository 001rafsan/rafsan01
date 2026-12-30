import React from 'react'
import { ArrowRight } from 'lucide-react'
import { Locale, ProjectItem, SiteContent } from '../data/content'
import { SplitReveal } from './fx/SplitReveal'
import { Warp } from './fx/Warp'
import { RouteId } from './Navbar'
import { NewSitesRow } from './NewSites'
import { WorkCategory } from './WorkPage'

function inferWorkCategory(project: ProjectItem): WorkCategory {
  const t = `${project.slug} ${project.title}`.toLowerCase()
  if (t.includes('game') || t.includes('florifa')) return 'game'
  if (t.includes('skill') || t.includes('blood')) return 'skills'
  if (t.includes('feature') || t.includes('dar')) return 'features'
  if (t.includes('mobile') || t.includes('app')) return 'mobile'
  return 'website'
}

interface WorkSectionProps {
  content: SiteContent
  locale: Locale
  onSelectProject: (project: ProjectItem, source?: HTMLElement | null) => void
  onOpenCategory?: (category: WorkCategory) => void
  onNavigate: (route: RouteId, anchor?: string) => void
  isStandalone?: boolean
}

export const WorkSection: React.FC<WorkSectionProps> = ({
  content,
  locale,
  onSelectProject,
  onOpenCategory,
  onNavigate,
  isStandalone = false,
}) => {
  return (
    <section
      id="work"
      className={`${isStandalone ? 'pt-32 pb-16' : 'pt-4 md:pt-6 pb-6 md:pb-8'} max-w-[1280px] mx-auto px-6 md:px-10`}
    >
      {/* Header Row (no logo icon next to SELECTED WORK, normal Plus Jakarta Sans font) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-14">
        <div className="lg:col-span-7">
          <p className="font-sans text-[12px] font-semibold tracking-[0.12em] uppercase text-[#6d28d9] mb-3">
            {content.work.eyebrow}
          </p>
          <SplitReveal as="h2" className="font-display font-bold text-[38px] md:text-[56px] leading-[1.03] tracking-[-0.035em] text-[#000000]">
            {content.work.title.includes(' for ') ? (
              <>
                <span className="font-bold">{content.work.title.split(' for ')[0]}</span>{' '}
                <span className="font-light">
                  for {content.work.title.split(' for ')[1].replace(/\.$/, '')}
                  <span
                    className="inline-block rounded-full bg-[#000000] align-baseline ml-[0.08em]"
                    style={{ width: '0.16em', height: '0.16em' }}
                    aria-hidden="true"
                  />
                </span>
              </>
            ) : (
              <>
                {content.work.title.replace(/\.$/, '')}
                <span
                  className="inline-block rounded-full bg-[#000000] align-baseline ml-[0.08em]"
                  style={{ width: '0.16em', height: '0.16em' }}
                  aria-hidden="true"
                />
              </>
            )}
          </SplitReveal>
        </div>

        <div className="lg:col-span-5 lg:pb-1">
          <p className="text-[16px] leading-[1.68] text-[#000000] max-w-[420px]">
            {content.work.subtitle}
          </p>
          {!isStandalone && (
            <button
              onClick={() => onNavigate('work')}
              className="font-ui mt-4 inline-flex items-center gap-2 text-[15px] font-medium text-[#6d28d9] hover:text-[#4c1d95] transition-colors cursor-pointer group"
            >
              <span>{content.work.viewAll}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>

      {/* 2x2 Exact Container-Query Frosted Glass Folder Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {content.work.projects.map((project) => (
          <Warp key={project.slug}>
          <article
            role="link"
            tabIndex={0}
            onClick={(e) => {
              if (onOpenCategory) {
                onOpenCategory(inferWorkCategory(project))
              } else {
                onSelectProject(project, e.currentTarget.querySelector<HTMLElement>('[data-zoom]'))
              }
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                if (onOpenCategory) {
                  onOpenCategory(inferWorkCategory(project))
                } else {
                  onSelectProject(project, e.currentTarget.querySelector<HTMLElement>('[data-zoom]'))
                }
              }
            }}
            className="fc cursor-pointer group"
          >
            <div className="fc-plate">
              {/* Neutral Folder Backplate */}
              <div className="fc-back" aria-hidden="true" />

              {/* Grounded Drop Shadow Beneath Folder */}
              <div className="fc-shadow" aria-hidden="true" />

              {/* 3 Tall 4:5 Fanned Thumbnails Peeking Behind Frosted Glass */}
              <div className="fc-file fc-file-l">
                <img
                  src={project.thumbs[0]}
                  alt={`${project.title} preview 1`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div data-zoom={project.slug} className="fc-file fc-file-c">
                <img
                  src={project.thumbs[1]}
                  alt={`${project.title} preview 2`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="fc-file fc-file-r">
                <img
                  src={project.thumbs[2]}
                  alt={`${project.title} preview 3`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Translucent Frosted Folder Front Panel + Crisp White SVG Glass Rim */}
              <div className="fc-panel-wrap">
                <div className="fc-panel p-[6cqw] flex flex-col justify-between">
                  <div className="max-w-[56cqw]">
                    <h3 className="font-display font-medium text-[clamp(17px,3.9cqw,23px)] tracking-[-0.025em] text-[#000000] leading-[1.15]">
                      {project.title.includes(' + ') ? (
                        <>
                          <span className="block">{project.title.split(' + ')[0]}</span>
                          <span className="block">+ {project.title.split(' + ')[1]}</span>
                        </>
                      ) : (
                        project.title
                      )}
                    </h3>
                    <p className="font-ui text-[clamp(11.5px,2.35cqw,13.5px)] text-[#000000]/80 mt-1.5 leading-snug">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex items-end justify-between">
                    <span className="font-mono-label text-[clamp(11px,2.3cqw,13px)] text-[#000000]">
                      {project.year}
                    </span>

                    <span
                      className="w-[clamp(40px,9.2cqw,52px)] h-[clamp(40px,9.2cqw,52px)] rounded-full bg-[#000000] text-white inline-flex items-center justify-center transition-all duration-300 group-hover:bg-[#7c3aed] shadow-md"
                      aria-hidden="true"
                    >
                      <ArrowRight className="w-[42%] h-[42%] transition-transform duration-300 group-hover:-rotate-45" />
                    </span>
                  </div>
                </div>

                {/* Crisp White Rim Tracing the Folder Silhouette so Glass Pops Cleanly */}
                <svg
                  viewBox="0 0 1000 1000"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                  aria-hidden="true"
                >
                  <path
                    d="M 2,95 Q 2,2 55,2 L 425,2 C 485,2 515,65 545,125 C 575,185 605,205 665,205 L 945,205 Q 998,205 998,300 L 998,905 Q 998,998 945,998 L 55,998 Q 2,998 2,905 Z"
                    fill="none"
                    stroke="rgba(255,255,255,0.72)"
                    strokeWidth="4"
                  />
                </svg>
              </div>
            </div>
          </article>
          </Warp>
        ))}
      </div>

      <NewSitesRow locale={locale} onSelectProject={onSelectProject} />
    </section>
  )
}
