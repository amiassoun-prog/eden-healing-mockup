'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

type Props = {
  size?: number;
  className?: string;
  href?: string;
};

export function EdenWordmark({ size = 26, className = '', href = '#top' }: Props) {
  const pulseRef = useRef<SVGCircleElement>(null);
  const strokeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    // Breathing pulse on the D's punctum
    if (pulseRef.current) {
      gsap.to(pulseRef.current, {
        attr: { r: 1.8 },
        opacity: 1,
        duration: 1.6,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }

    // First-load stroke reveal
    if (strokeRef.current) {
      const paths = strokeRef.current.querySelectorAll('path');
      gsap.set(paths, { strokeDasharray: 200, strokeDashoffset: 200, opacity: 1 });
      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.4,
        ease: 'expo.out',
        stagger: 0.12,
        delay: 0.4,
      });
    }
  }, []);

  // Aspect of viewBox tuned for 4 letters at 0.18em tracking
  const width = size * 4.4;

  return (
    <a
      href={href}
      className={`group inline-flex items-center ${className}`}
      data-cursor
      aria-label="Eden — home"
    >
      <svg
        width={width}
        height={size}
        viewBox="0 0 110 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <g
          ref={strokeRef}
          stroke="currentColor"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="text-ink/95"
        >
          {/* E (first) */}
          <path d="M 4 2 L 18 2 M 4 13 L 16 13 M 4 24 L 18 24 M 4 2 L 4 24" />

          {/* D — drawn as outline, with punctum (the pulse) inside */}
          <path d="M 30 2 L 30 24 L 36 24 C 42.5 24 46.5 19.5 46.5 13 C 46.5 6.5 42.5 2 36 2 L 30 2 Z" />

          {/* E (second) */}
          <path d="M 58 2 L 72 2 M 58 13 L 70 13 M 58 24 L 72 24 M 58 2 L 58 24" />

          {/* N */}
          <path d="M 84 24 L 84 2 L 100 24 L 100 2" />
        </g>

        {/* Punctum — the pulsing dot inside D */}
        <circle
          ref={pulseRef}
          cx="37.5"
          cy="13"
          r="0.9"
          fill="#F0A66E"
          opacity="0.55"
          style={{
            filter: 'drop-shadow(0 0 4px rgba(240, 166, 110, 0.9))',
          }}
        />

        {/* Outer halo around the punctum, slower beat */}
        <circle
          cx="37.5"
          cy="13"
          r="3.4"
          fill="none"
          stroke="#D9844F"
          strokeWidth="0.4"
          opacity="0.25"
          className="origin-center animate-pulse-slow"
          style={{ transformOrigin: '37.5px 13px' }}
        />
      </svg>
    </a>
  );
}
