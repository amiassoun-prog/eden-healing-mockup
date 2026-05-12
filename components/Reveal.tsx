'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Wipe direction */
  from?: 'bottom' | 'left' | 'right' | 'top';
  /** Delay relative to scroll position */
  start?: string;
  /** Slow scrub or quick play */
  scrub?: boolean;
};

export function Reveal({
  children,
  className = '',
  from = 'bottom',
  start = 'top 80%',
  scrub = true,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const clipMap: Record<string, { from: string; to: string }> = {
      bottom: { from: 'inset(100% 0% 0% 0%)', to: 'inset(0% 0% 0% 0%)' },
      top: { from: 'inset(0% 0% 100% 0%)', to: 'inset(0% 0% 0% 0%)' },
      left: { from: 'inset(0% 100% 0% 0%)', to: 'inset(0% 0% 0% 0%)' },
      right: { from: 'inset(0% 0% 0% 100%)', to: 'inset(0% 0% 0% 0%)' },
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: clipMap[from].from, opacity: 0.5 },
        {
          clipPath: clipMap[from].to,
          opacity: 1,
          ease: scrub ? 'none' : 'expo.out',
          duration: scrub ? undefined : 1.4,
          scrollTrigger: {
            trigger: el,
            start,
            end: scrub ? 'top 40%' : undefined,
            scrub: scrub ? 1.2 : false,
            toggleActions: scrub ? undefined : 'play none none reverse',
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [from, start, scrub]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
