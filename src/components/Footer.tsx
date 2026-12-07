import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 text-xs text-[#9AA4C4]">
            {PROFILE.location}
          </p>
        </div>

        <p className="font-mono text-xs text-[#9AA4C4]">
          © 2026 {PROFILE.fullName}
        </p>
      </div>
    </footer>
  );
}
