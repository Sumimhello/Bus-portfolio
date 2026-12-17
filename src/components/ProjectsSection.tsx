import { useState } from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { LoBotVisual } from './LoBotVisual';
import { ScrollReveal } from './ScrollReveal';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'logistics', label: 'Supply Chain' },
  { id: 'tech', label: 'Tech' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const visibleProjects = filterProjects(PROJECTS, activeCategory, searchQuery);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-slate-200 bg-[#F4F7FC] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Selected Builds &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-4xl"
            >
              Projects
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter projects by keyword"
                placeholder="Search tools or domain..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-9 text-xs text-[#0B1228] shadow-sm placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none sm:w-52"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-[#64748B] hover:text-[#0B1228]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-white p-1 shadow-sm"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    aria-pressed={isSelected}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-[#2563EB] text-white shadow-sm'
                        : 'text-[#475569] hover:bg-slate-100 hover:text-[#0B1228]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
            </div>
          </div>
        </ScrollReveal>

        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="font-display text-xl font-semibold text-[#0B1228] uppercase">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#475569]">
              Adjust the category tab or clear your keyword search to view all four flagship initiatives.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              Reset project filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2" data-testid="projects-grid">
            {visibleProjects.map((project, idx) => (
              <ScrollReveal
                key={project.id}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                delay={idx % 2 === 1 ? 150 : 0}
                className="flex"
              >
                <article
                  className="flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-600/10"
                >
                <div>
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 ${
                      project.id === 'tbwc-prototype' ? 'bg-[#EEF2F7] p-3' : 'bg-[#EFF4FB]'
                    }`}
                  >
                    {project.id === 'lobot-platform' ? (
                      <LoBotVisual compact />
                    ) : !brokenImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className={`h-full w-full transition-transform duration-300 hover:scale-[1.02] ${
                          project.id === 'tbwc-prototype' || project.id === 'gesture-browser-controller'
                            ? 'object-contain'
                            : 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFF4FB] to-[#E2E8F0] p-6 text-center">
                        <span className="font-display text-xl font-bold text-[#1D4ED8] uppercase">
                          {project.shortTitle}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                        ({project.index}) · {project.categoryLabel}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[#0284C7]">
                        {project.metricBadge}
                      </p>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1228] uppercase">
                      {project.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#64748B] tabular-nums">
                      {project.role} · {project.period}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#1E293B]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {project.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:px-7">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#1D4ED8] transition-colors hover:text-[#0B1228] whitespace-nowrap shrink-0"
                  >
                    <span>Read case study: {project.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#475569] transition-colors hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                    >
                      <span>{project.externalLabel ?? 'Open Files'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
