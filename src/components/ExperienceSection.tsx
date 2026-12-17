import { useState } from 'react';
import { EXPERIENCES, type ExperienceTrack } from '../data/portfolioData';
import { filterExperiences, getExperienceCounts } from '../utils/portfolioLogic';
import { ScrollReveal } from './ScrollReveal';

export function ExperienceSection() {
  const [activeTrack, setActiveTrack] = useState<ExperienceTrack>('all');
  const counts = getExperienceCounts(EXPERIENCES);
  const visibleItems = filterExperiences(EXPERIENCES, activeTrack);

  const trackTabs: { id: ExperienceTrack; label: string; count: number }[] = [
    { id: 'all', label: 'All Roles', count: counts.all },
    { id: 'industry', label: 'Tech & Industry', count: counts.industry },
    { id: 'leadership', label: 'Leadership & Community', count: counts.leadership },
  ];

  return (
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-slate-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Career &amp; Leadership
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-4xl"
            >
              Experience
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience by track"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F7FC] p-1.5"
          >
            {trackTabs.map((tab) => {
              const isSelected = activeTrack === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTrack(tab.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums ${
                    isSelected
                      ? 'bg-[#2563EB] text-white shadow-sm'
                      : 'text-[#475569] hover:bg-white hover:text-[#0B1228]'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-5" data-testid="experience-list">
          {visibleItems.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              delay={idx === 0 ? 0 : 75}
            >
              <article
                className="rounded-2xl border border-slate-200 bg-[#F8FAFD] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md hover:shadow-blue-600/8 md:p-8"
              >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr] lg:gap-10">
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                      <span>({item.index})</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#64748B]">{item.trackLabel}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1228] uppercase">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#1E40AF]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[#64748B] tabular-nums">
                      {item.period}
                    </p>
                  </div>

                  {item.image && (
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.organization}
                        referrerPolicy="no-referrer"
                        className="h-36 w-full object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-sm leading-relaxed text-[#1E293B] sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#475569]">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-[#334155]">
                    <span className="font-mono font-semibold text-[#0B1228] uppercase">Impact: </span>
                    <span>{item.outcome}</span>
                  </div>
                </div>
              </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
