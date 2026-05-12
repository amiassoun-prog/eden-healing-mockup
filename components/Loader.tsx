'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useAudio } from './audio/AudioEngine';

export function Loader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const audio = useAudio();
  const rootRef = useRef<HTMLDivElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const tickedRef = useRef(false);

  useEffect(() => {
    // Counter 0 → 100 over 1.4s
    const obj = { v: 0 };
    gsap.to(obj, {
      v: 100,
      duration: 1.4,
      ease: 'power2.inOut',
      onUpdate: () => setCount(Math.floor(obj.v)),
      onComplete: () => {
        // Bell sound on completion
        if (audio?.playBell && !tickedRef.current) {
          tickedRef.current = true;
          audio.playBell(528);
        }

        const tl = gsap.timeline({
          onComplete: () => setDone(true),
        });

        // Flash
        tl.to(flashRef.current, {
          opacity: 0.85,
          duration: 0.15,
          ease: 'power2.out',
        });
        tl.to(flashRef.current, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.in',
        });

        // Orb expand
        tl.to(
          orbRef.current,
          {
            scale: 80,
            opacity: 0,
            duration: 1.1,
            ease: 'expo.out',
          },
          0
        );

        // Counter/label out
        tl.to(
          [counterRef.current, labelRef.current],
          {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: 'power2.in',
          },
          0
        );

        // Root fade out
        tl.to(
          rootRef.current,
          {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          0.4
        );
      },
    });
  }, [audio]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] bg-bg flex items-center justify-center pointer-events-none"
      style={{ willChange: 'opacity' }}
    >
      {/* Pulsing orb behind */}
      <div
        ref={orbRef}
        className="absolute w-3 h-3 rounded-full"
        style={{
          background: 'radial-gradient(circle, #F0A66E, #D9844F 40%, transparent 70%)',
          boxShadow: '0 0 40px 10px rgba(217, 132, 79, 0.6)',
          willChange: 'transform, opacity',
        }}
      />

      {/* Flash overlay */}
      <div
        ref={flashRef}
        className="absolute inset-0 bg-amber-light opacity-0 pointer-events-none"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Counter */}
      <div className="relative flex flex-col items-center gap-4">
        <div
          ref={labelRef}
          className="latin text-[10px] tracking-[0.5em] uppercase text-amber/70"
        >
          Eden · Tuning
        </div>
        <div
          ref={counterRef}
          className="latin text-[clamp(5rem,12vw,10rem)] font-extralight text-sand tabular-nums leading-none"
          style={{ fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.02em' }}
        >
          {String(count).padStart(2, '0')}
        </div>
        <div className="w-16 h-px bg-gradient-to-r from-transparent via-amber to-transparent" />
      </div>
    </div>
  );
}
