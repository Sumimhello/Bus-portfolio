import { useState } from 'react';
import { ArrowRight, ExternalLink, Search, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';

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
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
              Selected Builds &amp; Case Studies
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl"
            >
              Projects
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#9AA4C4]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter projects by keyword"
                placeholder="Search tools or domain..."
                className="w-full rounded-xl border border-white/12 bg-[#0B1026] py-2 pr-8 pl-9 text-xs text-white placeholder:text-[#9AA4C4] focus:border-[#5B79FF] focus:outline-none sm:w-52"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear project search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-[#9AA4C4] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-white/12 bg-[#0B1026] p-1"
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
                        ? 'bg-[#2E52FF] text-white'
                        : 'text-[#9AA4C4] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-white/12 bg-[#0B1026] p-10 text-center">
            <p className="font-display text-xl font-semibold text-white uppercase">
              No matching projects found
            </p>
            <p className="mt-2 text-sm text-[#9AA4C4]">
              Adjust the category tab or clear your keyword search to view all four flagship initiatives.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2E52FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E3AF0]"
            >
              Reset project filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2" data-testid="projects-grid">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#0B1026] transition-colors duration-150 hover:border-white/25"
              >
                <div>
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 ${
                      project.id === 'tbwc-prototype' || project.id === 'acai-freight' || project.id === 'acai-transportation'
                        ? 'bg-[#EEF2F7] p-3'
                        : 'bg-[#121A3A]'
                    }`}
                  >
                    {!brokenImages[project.id] ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className={`h-full w-full transition-transform duration-300 hover:scale-[1.02] ${
                          project.id === 'tbwc-prototype' || project.id === 'acai-transportation'
                            ? 'object-contain'
                            : 'object-cover object-center'
                        }`}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#121A3A] to-[#0B1026] p-6 text-center">
                        <span className="font-display text-xl font-bold text-[#AFC0FF] uppercase">
                          {project.shortTitle}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-7">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-mono text-xs text-[#5B79FF] tabular-nums">
                        ({project.index}) · {project.categoryLabel}
                      </p>
                      <p className="font-mono text-xs font-semibold text-[#AFC0FF]">
                        {project.metricBadge}
                      </p>
                    </div>

                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white uppercase">
                      {project.title}
                    </h3>

                    <p className="mt-1 font-mono text-xs text-[#9AA4C4] tabular-nums">
                      {project.role} · {project.period}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#D8E0F8]">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#9AA4C4] sm:text-sm">
                      {project.highlights.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E52FF]" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-4 sm:px-7">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#5B79FF] transition-colors hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>Read case study: {project.shortTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {project.externalUrl && (
                    <a
                      href={project.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9AA4C4] transition-colors hover:text-white whitespace-nowrap shrink-0"
                    >
                      <span>{project.externalLabel ?? 'Open Files'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
