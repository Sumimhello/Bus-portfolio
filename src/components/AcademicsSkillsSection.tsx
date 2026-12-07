import { EDUCATION, PRIZES, SKILL_GROUPS } from '../data/portfolioData';

export function AcademicsSkillsSection() {
  return (
    <section id="education" aria-labelledby="education-heading" className="border-t border-white/10 py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
                Academic Path
              </p>
              <h2
                id="education-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl"
              >
                Education &amp; Global Exchange
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#AFC0FF] tabular-nums">
              04 Milestones
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {EDUCATION.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1026] p-6"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs text-[#5B79FF] tabular-nums">
                      ({item.index}) · {item.location}
                    </span>
                    <span className="font-mono text-xs text-[#9AA4C4] tabular-nums">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white uppercase">
                    {item.program}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#AFC0FF]">
                    {item.institution}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3.5 text-xs leading-relaxed text-[#9AA4C4] sm:text-sm">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
                Technical &amp; Analytical Toolkit
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                Skills &amp; Languages
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#AFC0FF] tabular-nums">
              04 Core Domains
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <article
                key={group.id}
                className="flex flex-col justify-between rounded-2xl border border-white/12 bg-[#0B1026] p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#5B79FF] tabular-nums">
                    ({group.index})
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-white uppercase">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9AA4C4] sm:text-sm">
                    {group.summary}
                  </p>
                </div>

                <p className="mt-4 border-t border-white/10 pt-3.5 font-mono text-xs text-[#D8E0F8]">
                  {group.tools.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div id="honors" className="scroll-mt-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#5B79FF] uppercase">
                Recognition
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl">
                Honors &amp; Prizes
              </h2>
            </div>
            <p className="font-mono text-sm font-semibold text-[#AFC0FF] tabular-nums">
              05 Awards
            </p>
          </div>

          <div className="mt-8 divide-y divide-white/10 rounded-2xl border border-white/12 bg-[#0B1026]">
            {PRIZES.map((prize) => (
              <div
                key={prize.id}
                className="grid grid-cols-1 gap-3 p-6 md:grid-cols-[120px_1.2fr_1.4fr] md:items-baseline md:gap-6"
              >
                <div className="font-mono text-xs text-[#5B79FF] tabular-nums">
                  ({prize.index}) · {prize.year}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-white uppercase">
                    {prize.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#AFC0FF]">
                    {prize.issuer}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-[#9AA4C4] sm:text-sm">
                  {prize.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
