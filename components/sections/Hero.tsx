'use client';

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroWaveform } from '@/components/HeroWaveform';
import { Magnetic } from '@/components/Magnetic';
import { useAudio } from '@/components/audio/AudioEngine';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SingingBowl = dynamic(
  () => import('@/components/three/SingingBowl').then((m) => m.SingingBowl),
  { ssr: false }
);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const audio = useAudio();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial reveal
      const title = titleRef.current;
      if (title) {
        const words = Array.from(title.querySelectorAll('.w'));
        gsap.set(words, { opacity: 0, y: 100, rotateX: -45, transformOrigin: '50% 50% -50px' });
        gsap.to(words, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1.6,
          ease: 'expo.out',
          stagger: 0.09,
          delay: 0.4,
        });
      }

      gsap.from('.hero-eyebrow', { opacity: 0, y: 20, duration: 1.2, ease: 'power3.out', delay: 0.2 });
      gsap.from('.hero-sub', { opacity: 0, y: 30, duration: 1.4, ease: 'power3.out', delay: 1.5 });
      gsap.from('.hero-cta', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 1.8, stagger: 0.15 });
      gsap.from('.hero-label', { opacity: 0, scale: 0.85, duration: 1.0, ease: 'back.out(1.4)', delay: 2.2, stagger: 0.12 });
      gsap.from('.bowl-frame', { opacity: 0, scale: 0.7, duration: 1.8, ease: 'expo.out', delay: 1.0 });

      // PIN + MORPH on scroll — desktop only (mobile keeps native scroll)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=80%',
            scrub: 1.2,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
          },
        });

        // Bowl shrinks and moves to corner
        tl.to('.bowl-frame', { scale: 0.55, y: '-=120', x: '+=60', ease: 'none' }, 0);

        // Title compresses, fades partially
        tl.to('.hero-title', { scale: 0.78, y: '-=40', opacity: 0.55, ease: 'none' }, 0);

        // Sub + CTAs fade out fully
        tl.to('.hero-sub', { opacity: 0, y: -40, ease: 'none' }, 0);
        tl.to('.hero-cta', { opacity: 0, y: -40, ease: 'none' }, 0);

        // Floating labels fade
        tl.to('.hero-label', { opacity: 0, scale: 0.7, ease: 'none' }, 0);

        // Eyebrow transforms
        tl.to('.hero-eyebrow', { opacity: 0, y: -30, ease: 'none' }, 0);

        // New eyebrow appears
        tl.fromTo('.hero-eyebrow-next', { opacity: 0, y: 30 }, { opacity: 1, y: 0, ease: 'none' }, 0.5);

        // Background vignette darkens
        tl.to('.hero-vignette', { opacity: 1, ease: 'none' }, 0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-16"
    >
      {/* Waveform — full hero background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 opacity-95">
          <HeroWaveform />
        </div>
      </div>

      {/* 3D Singing Bowl — desktop only, mobile keeps clean waveform */}
      <div className="bowl-frame absolute z-[1] pointer-events-auto hidden md:block
                      w-[520px] h-[520px]"
           style={{ top: '52%', left: '50%', transform: 'translate(-50%, -50%)' }}>
        <SingingBowl />
      </div>

      {/* Vignette — softer, borderless edges */}
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 38%, rgba(10, 9, 8, 0) 0%, rgba(10, 9, 8, 0.4) 80%, rgba(10, 9, 8, 0.65) 100%)',
        }}
      />

      {/* Deeper vignette that fades in during pin */}
      <div
        className="hero-vignette absolute inset-0 z-[2] pointer-events-none opacity-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,9,8,0) 0%, rgba(10,9,8,0.7) 100%)',
        }}
      />

      <div className="container-x relative z-10 flex flex-col items-center text-center hero-content">
        <div className="hero-eyebrow eyebrow mb-10 flex items-center gap-3">
          <span className="inline-block w-10 h-px bg-amber/55" />
          <span>A Sound Healing Practice · Tel Aviv</span>
          <span className="inline-block w-10 h-px bg-amber/55" />
        </div>

        {/* Next eyebrow that appears on scroll */}
        <div className="hero-eyebrow-next eyebrow absolute top-32 left-1/2 -translate-x-1/2 flex items-center gap-3 opacity-0">
          <span className="num-display text-sm">01</span>
          <span className="w-8 h-px bg-amber/40" />
          <span>Resonance · להמשיך</span>
        </div>

        <h1
          ref={titleRef}
          className="hero-title text-mega text-sand mb-9 max-w-[18ch] [perspective:1000px]"
          style={{ fontWeight: 200 }}
        >
          <span className="w inline-block">רטט</span>{' '}
          <span className="w inline-block">שמחזיר</span>
          <br />
          <span className="w inline-block">אותך</span>{' '}
          <span className="w inline-block text-amber italic font-light">הביתה</span>
        </h1>

        <p className="hero-sub text-ink-dim text-[17px] md:text-xl max-w-md md:max-w-xl mb-14 font-light leading-relaxed">
          75 דקות. קערות, גונג, נשימה.
          <br className="md:hidden" />
          <span className="block md:inline"> בלי תפילות, בלי מנטרות.</span>
          <span className="block mt-2 text-ink-mute">רק הגוף, שיודע בעצמו מה לעשות.</span>
        </p>

        <div className="hero-cta flex flex-wrap items-center justify-center gap-4">
          <Magnetic strength={0.3} radius={100}>
            <a
              href="#book"
              className="btn-primary"
              data-cursor
              onMouseEnter={() => audio?.playSoft()}
            >
              <span>הזמנת סשן</span>
              <span aria-hidden>←</span>
            </a>
          </Magnetic>
          <Magnetic strength={0.25} radius={80}>
            <a href="#about" className="btn-ghost" data-cursor>
              <span>מה זה בכלל?</span>
            </a>
          </Magnetic>
        </div>

        {/* Scroll indicator — inline so it stays inside viewport even with mobile URL bar */}
        <div className="mt-12 md:mt-14 flex flex-col items-center gap-2 text-ink/40">
          <span className="latin text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <div className="w-px h-8 md:h-10 bg-gradient-to-b from-amber/60 to-transparent animate-pulse-slow" />
        </div>
      </div>

      {/* Floating labels */}
      <div className="absolute inset-0 z-20 pointer-events-none hidden lg:block">
        <div className="hero-label label-pill absolute left-[5%] top-[38%]">
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span>קערות קריסטל</span>
        </div>
        <div className="hero-label label-pill absolute right-[5%] top-[48%]">
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span>גונג טיבטי</span>
        </div>
        <div className="hero-label label-pill absolute left-[7%] bottom-[20%]">
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span>נשימה מודרכת</span>
        </div>
        <div className="hero-label label-pill absolute right-[5%] bottom-[26%]">
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span>סשן 1-on-1</span>
        </div>
      </div>

      <div className="hero-label absolute bottom-8 left-1/2 -translate-x-1/2 z-30 latin text-[10px] tracking-[0.3em] uppercase text-ink/40 hidden md:block pointer-events-none">
        · Click the bowl ·
      </div>
    </section>
  );
}
