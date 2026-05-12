'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function SectionDivider() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.div-line-inner',
        { width: '0%', opacity: 0 },
        {
          width: '100%',
          opacity: 1,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.div-dot',
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'back.out(1.6)',
          delay: 0.4,
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex items-center justify-center py-3 md:py-8 overflow-hidden"
      aria-hidden
    >
      <div className="relative w-40 md:w-64 h-px flex items-center justify-center">
        <div className="div-line-inner absolute inset-y-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-amber/40 to-transparent" style={{ width: '0%' }} />
        <div className="div-dot relative w-1 h-1 rounded-full bg-amber" style={{ boxShadow: '0 0 12px rgba(217,132,79,0.7)' }} />
      </div>
    </div>
  );
}
