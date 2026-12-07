import { IMPACT_METRICS } from '../data/portfolioData';

export function ImpactPanel() {
  return (
    <section aria-labelledby="impact-heading" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="cobalt-panel-gradient rounded-2xl p-7 sm:p-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#D8E0F8] uppercase">
                Track Record
              </p>
              <h2
                id="impact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl"
              >
                Built across continents, industries &amp; disciplines.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#E4ECFF]">
              Combining enterprise administration precision, logistics network strategy, and physical product prototyping.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((item) => (
              <div
                key={item.id}
                className={
                  item.inverted
                    ? 'rounded-xl bg-white p-6 text-[#0A0F22]'
                    : 'rounded-xl border border-white/20 bg-white/10 p-6 text-white'
                }
              >
                <p
                  className={`font-display text-3xl font-bold tracking-tight tabular-nums ${
                    item.inverted ? 'text-[#1E3AF0]' : 'text-white'
                  }`}
                >
                  {item.value}
                </p>
                <p
                  className={`mt-2 text-sm font-semibold ${
                    item.inverted ? 'text-[#0A0F22]' : 'text-[#E4ECFF]'
                  }`}
                >
                  {item.label}
                </p>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    item.inverted ? 'text-[#334155]' : 'text-[#D8E0F8]'
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
