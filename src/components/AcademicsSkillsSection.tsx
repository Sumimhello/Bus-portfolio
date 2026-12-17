import { EDUCATION, PRIZES, SKILL_GROUPS } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export function AcademicsSkillsSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="border-t border-slate-200 bg-white py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        <ScrollReveal>
          <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                Academic Path
              </p>
              <h2
                id="education-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-4xl"
              >
                Education &amp; Global Exchange
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
              04 Milestones
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {EDUCATION.map((item, idx) => (
              <ScrollReveal key={item.id} direction="zoom" delay={idx % 2 === 1 ? 150 : 0} className="flex">
                <article
                  className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFD] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                      ({item.index}) · {item.location}
                    </span>
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0B1228] uppercase">
                    {item.program}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#1E40AF]">
                    {item.institution}
                  </p>
                </div>

                <p className="mt-4 border-t border-slate-200 pt-3.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {item.detail}
                </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal delay={75}>
          <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                Technical &amp; Analytical Toolkit
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-4xl">
                Skills &amp; Languages
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
              04 Core Domains
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <ScrollReveal key={group.id} direction="zoom" delay={idx % 2 === 1 ? 150 : 0} className="flex">
                <article
                  className="flex w-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFD] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
                >
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                    ({group.index})
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0B1228] uppercase">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {group.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-slate-200 pt-3.5 font-mono text-xs font-medium text-[#1E293B]">
                  {group.tools.join(' · ')}
                </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal delay={150}>
          <div id="honors" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                Recognition
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-4xl">
                Honors &amp; Prizes
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
              05 Awards
            </p>
          </div>

          <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FAFD] shadow-sm">
            {PRIZES.map((prize) => (
              <div
                key={prize.id}
                className="grid grid-cols-1 gap-3 p-6 md:grid-cols-[120px_1.2fr_1.4fr] md:items-baseline md:gap-6"
              >
                <div className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                  ({prize.index}) · {prize.year}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0B1228] uppercase">
                    {prize.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#1E40AF]">
                    {prize.issuer}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {prize.context}
                </p>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
