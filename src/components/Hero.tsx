import { useState } from 'react';
import { ArrowDownRight, ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="top" className="hero-radial-glow relative overflow-hidden border-b border-slate-200/80 pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.45fr_0.85fr] lg:gap-12">
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3 animate-[hero-slide-up_0.6s_cubic-bezier(0.22,1,0.36,1)_both]">
                <span className="h-px w-8 bg-[#2563EB]" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
                  {PROFILE.kicker}
                </p>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-5xl lg:text-[3.85rem] lg:leading-[1.02] animate-[hero-slide-up_0.7s_cubic-bezier(0.22,1,0.36,1)_0.08s_both]">
                <span className="block text-[#1D4ED8]">
                  {PROFILE.headlineAccent}
                </span>
              </h1>

              <div className="animate-[hero-slide-up_0.7s_cubic-bezier(0.22,1,0.36,1)_0.16s_both]">
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#1E293B] sm:text-lg">
                  {PROFILE.bioLead}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                  {PROFILE.bioSub}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 animate-[hero-slide-up_0.7s_cubic-bezier(0.22,1,0.36,1)_0.24s_both]">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-md hover:shadow-blue-600/20 whitespace-nowrap shrink-0"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1228] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-blue-50/60 hover:shadow-md whitespace-nowrap shrink-0"
              >
                <span>Explore projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold text-[#1D4ED8] transition-colors duration-150 hover:text-[#0B1228] whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <aside className="flex flex-col justify-between gap-5 animate-[hero-slide-up_0.8s_cubic-bezier(0.22,1,0.36,1)_0.15s_both]">
            <div className="group relative mx-auto w-full max-w-[380px] pt-2 lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[50%] rounded-2xl border border-blue-400/30 bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#0EA5E9] shadow-lg shadow-blue-600/15 transition-all duration-500 ease-out group-hover:shadow-xl group-hover:shadow-blue-600/25"
              />
              <div className="relative z-10 flex w-full items-end justify-center overflow-hidden rounded-b-2xl">
                {!portraitError ? (
                  <img
                    src={PROFILE.portraitImage}
                    alt="Portrait of Nguyen Thi Nha Truc"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="block h-[300px] w-auto max-w-[82%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.02] sm:h-[325px]"
                  />
                ) : (
                  <div className="flex h-[240px] w-full items-center justify-center font-display text-4xl font-bold text-[#1D4ED8]">
                    NT
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-center">
                <p className="font-display text-xl font-semibold tracking-tight text-[#0B1228] uppercase">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-sm font-medium text-[#2563EB]">
                  Supply Chain &amp; Logistics
                </p>
              </div>

              <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-4 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-xs text-[#64748B] uppercase">Base</dt>
                  <dd className="text-right font-medium text-[#0B1228]">Ho Chi Minh City, VN</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-xs text-[#64748B] uppercase">Degree</dt>
                  <dd className="text-right font-medium text-[#0B1228] tabular-nums">RMIT · 2023–2027</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-xs text-[#64748B] uppercase">Exchange</dt>
                  <dd className="text-right font-medium text-[#0B1228]">Guelph CA · RMIT AU</dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-xs text-[#64748B] uppercase">Languages</dt>
                  <dd className="text-right font-medium text-[#0B1228] tabular-nums">VI · EN · FR</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        <div className="mt-12 flex items-center gap-3 text-[#64748B] animate-[hero-slide-up_0.75s_cubic-bezier(0.22,1,0.36,1)_0.3s_both]">
          <span className="h-px w-10 bg-slate-300 animate-[scroll-cue-nudge_2.2s_ease-in-out_infinite]" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
