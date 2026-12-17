import { useEffect, useRef, useState } from 'react';
import { IMPACT_METRICS } from '../data/portfolioData';
import { formatAnimatedMetric } from '../utils/portfolioLogic';

const CARD_DELAY_CLASSES = ['delay-0', 'delay-100', 'delay-200', 'delay-300'] as const;

export function ImpactPanel() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      setProgress(1);
      return;
    }

    const element = sectionRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.9) {
            // Reset only when user scrolls back up above the panel so scrolling down replays cleanly
            setInView(false);
            setProgress(0);
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setProgress(1);
      return;
    }

    let frameId = 0;
    const durationMs = 1050;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const next = Math.min(1, elapsed / durationMs);
      setProgress(next);
      if (next < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="impact"
      aria-labelledby="impact-heading"
      className="py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div
          className={`cobalt-panel-gradient rounded-2xl p-7 shadow-lg shadow-blue-600/15 transition-all duration-700 ease-out sm:p-10 ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-[#D8E0F8] uppercase">
                Track Record
              </p>
              <h2
                id="impact-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-white uppercase sm:text-4xl"
              >
                Built across continents, industries &amp; disciplines
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#E4ECFF]">
              Combining enterprise administration precision, logistics network strategy, and physical product prototyping
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((item, idx) => {
              const displayedValue = formatAnimatedMetric(item.value, progress);
              const delayClass = CARD_DELAY_CLASSES[idx] ?? 'delay-0';

              return (
                <div
                  key={item.id}
                  className={`transition-all duration-700 ease-out ${delayClass} ${
                    inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  } ${
                    item.inverted
                      ? 'rounded-xl bg-white p-6 text-[#0A0F22] shadow-sm'
                      : 'rounded-xl border border-white/20 bg-white/10 p-6 text-white'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      data-testid={`impact-metric-${item.id}`}
                      aria-label={item.value}
                      className={`font-display text-3xl font-bold tracking-tight tabular-nums transition-transform duration-700 ease-out ${delayClass} ${
                        inView ? 'translate-y-0' : 'translate-y-4'
                      } ${item.inverted ? 'text-[#1E3AF0]' : 'text-white'}`}
                    >
                      {displayedValue}
                    </p>
                  </div>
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

