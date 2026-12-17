import { useEffect, useRef, useState, type ReactNode } from 'react';

type DelayStep = 0 | 75 | 100 | 150 | 200 | 300;
type RevealDirection = 'up' | 'left' | 'right' | 'zoom';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: DelayStep;
  direction?: RevealDirection;
}

const DELAY_CLASS_MAP: Record<DelayStep, string> = {
  0: 'delay-0',
  75: 'delay-75',
  100: 'delay-100',
  150: 'delay-150',
  200: 'delay-200',
  300: 'delay-300',
};

const HIDDEN_STATE_MAP: Record<RevealDirection, string> = {
  up: 'translate-y-7 opacity-0',
  left: '-translate-x-7 opacity-0',
  right: 'translate-x-7 opacity-0',
  zoom: 'scale-[0.96] translate-y-4 opacity-0',
};

const VISIBLE_STATE_MAP: Record<RevealDirection, string> = {
  up: 'translate-y-0 opacity-100',
  left: 'translate-x-0 opacity-100',
  right: 'translate-x-0 opacity-100',
  zoom: 'scale-100 translate-y-0 opacity-100',
};

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const element = containerRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -28px 0px' },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        DELAY_CLASS_MAP[delay]
      } ${
        isVisible ? VISIBLE_STATE_MAP[direction] : HIDDEN_STATE_MAP[direction]
      } ${className}`}
    >
      {children}
    </div>
  );
}
