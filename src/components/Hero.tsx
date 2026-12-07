import { useState } from 'react';
import { ArrowDownRight, ArrowRight, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section id="top" className="hero-radial-glow relative overflow-hidden border-b border-white/10 pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[1.45fr_0.85fr] lg:gap-12">
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#5B79FF]" aria-hidden="true" />
                <p className="font-mono text-xs font-medium tracking-wider text-[#AFC0FF] uppercase">
                  {PROFILE.kicker}
                </p>
              </div>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-[3.85rem] lg:leading-[1.02]">
                {PROFILE.headlineTop}
                <span className="mt-2 block text-[#5B79FF]">
                  {PROFILE.headlineAccent}
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D8E0F8] sm:text-lg">
                {PROFILE.bioLead}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9AA4C4] sm:text-base">
                {PROFILE.bioSub}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2E52FF] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1E3AF0] whitespace-nowrap shrink-0"
              >
                <span>Get in touch</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1026] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:border-white/30 hover:bg-[#121A3A] whitespace-nowrap shrink-0"
              >
                <span>Explore projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#AFC0FF]" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.cvPdfPath}
                download="Nguyen_Thi_Nha_Truc_CV.pdf"
                className="inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#AFC0FF] transition-colors duration-150 hover:text-white whitespace-nowrap shrink-0"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          <aside className="flex flex-col justify-center gap-6 rounded-2xl border border-white/12 bg-[#0B1026] p-6 sm:p-7">
            <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left lg:flex-col lg:items-center lg:text-center">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border-2 border-[#2E52FF]/50 bg-[#121A3A]">
                {!portraitError ? (
                  <img
                    src={PROFILE.portraitImage}
                    alt="Portrait of Nguyen Thi Nha Truc"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="h-full w-full scale-[1.15] object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-display text-2xl font-bold text-[#AFC0FF]">
                    NT
                  </div>
                )}
              </div>

              <div className="mt-4 sm:mt-0 lg:mt-4">
                <p className="font-display text-xl font-semibold tracking-tight text-white uppercase">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-sm text-[#AFC0FF]">
                  Supply Chain &amp; Logistics
                </p>
                <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#9AA4C4]">
                  Supply Chain Logistics, Global Business &amp; Mechanical Prototyping
                </p>
              </div>
            </div>

            <dl className="space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-xs text-[#9AA4C4] uppercase">Base</dt>
                <dd className="text-right font-medium text-white">Ho Chi Minh City, VN</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-xs text-[#9AA4C4] uppercase">Degree</dt>
                <dd className="text-right font-medium text-white tabular-nums">RMIT · 2023–2027</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-xs text-[#9AA4C4] uppercase">Exchange</dt>
                <dd className="text-right font-medium text-white">Guelph Mech Eng · RMIT AU</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="font-mono text-xs text-[#9AA4C4] uppercase">Languages</dt>
                <dd className="text-right font-medium text-white tabular-nums">VI · EN (IELTS 6.5) · FR</dd>
              </div>
            </dl>
          </aside>
        </div>

        <div className="mt-12 flex items-center gap-3 text-[#9AA4C4]">
          <span className="h-px w-10 bg-white/20" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase">Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
