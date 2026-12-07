import { useState } from 'react';
import { EXPERIENCES, type ExperienceTrack } from '../data/portfolioData';
import { filterExperiences, getExperienceCounts } from '../utils/portfolioLogic';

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
    <section id="experience" aria-labelledby="experience-heading" className="border-t border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
              Career &amp; Leadership
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl"
            >
              Experience
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter experience by track"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/12 bg-[#0B1026] p-1.5"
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
                      ? 'bg-[#2E52FF] text-white'
                      : 'text-[#9AA4C4] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 space-y-5" data-testid="experience-list">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-white/12 bg-[#0B1026] p-6 transition-colors duration-150 hover:border-white/25 md:p-8"
            >
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[300px_1fr] lg:gap-10">
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#5B79FF] tabular-nums">
                      <span>({item.index})</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#9AA4C4]">{item.trackLabel}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white uppercase">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#AFC0FF]">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 font-mono text-xs text-[#9AA4C4] tabular-nums">
                      {item.period}
                    </p>
                  </div>

                  {item.image && (
                    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#121A3A]">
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
                    <p className="text-sm leading-relaxed text-[#D8E0F8] sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#9AA4C4]">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2E52FF]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-[#AFC0FF]">
                    <span className="font-mono font-semibold text-white uppercase">Impact: </span>
                    <span>{item.outcome}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
