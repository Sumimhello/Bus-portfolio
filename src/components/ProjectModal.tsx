import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { LoBotVisual } from './LoBotVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-[#0B1228] shadow-2xl animate-[modal-slide-up_0.28s_cubic-bezier(0.22,1,0.36,1)_both] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
              {project.index} · {project.categoryLabel} · {project.period}
            </p>
            <h3
              id="modal-project-title"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B1228] uppercase sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#1E40AF]">{project.role}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.shortTitle} case study`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-[#F8FAFD] text-[#0B1228] transition-colors hover:border-slate-300 hover:bg-slate-100"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-[#EFF4FB]">
          {project.id === 'lobot-platform' ? (
            <div className="aspect-[16/9] w-full">
              <LoBotVisual />
            </div>
          ) : (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="max-h-80 w-full object-contain bg-[#F4F6FA] p-3"
            />
          )}
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#334155]">
          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Challenge
            </h4>
            <p className="mt-1.5">{project.challenge}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Approach &amp; Execution
            </h4>
            <p className="mt-1.5">{project.approach}</p>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Key Deliverables
            </h4>
            <ul className="mt-2 space-y-2 text-[#475569]">
              {project.highlights.map((line, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-blue-200 bg-[#EFF6FF] p-4">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
              Outcome
            </h4>
            <p className="mt-1.5 font-medium text-[#0B1228]">{project.impact}</p>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <p className="font-mono text-xs text-[#64748B]">
              Tools &amp; Methods: {project.tools.join(' · ')}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200 pt-5">
          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>{project.externalLabel ?? 'Open External Artifact'}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1228] transition-colors hover:bg-slate-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
