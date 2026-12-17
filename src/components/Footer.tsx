import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-8">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold tracking-wide text-[#0B1228] uppercase">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 text-xs text-[#64748B]">
            Ho Chi Minh City, Vietnam
          </p>
        </div>

        <p className="font-mono text-xs text-[#64748B]">
          © 2026
        </p>
      </div>
    </footer>
  );
}
