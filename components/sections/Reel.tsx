'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useAudio } from '@/components/audio/AudioEngine';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Reel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const audio = useAudio();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Scrub clipPath wipe — reveal from horizontal center outward
      gsap.fromTo(
        wrapRef.current,
        { clipPath: 'inset(0% 50% 0% 50%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1.4,
          },
        }
      );

      gsap.from('.reel-eyebrow, .reel-title', {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.reel-header',
          start: 'top 80%',
          end: 'top 45%',
          scrub: 1.2,
        },
      });

      gsap.from('.reel-caption', {
        opacity: 0,
        y: 20,
        scrollTrigger: {
          trigger: '.reel-caption',
          start: 'top 90%',
          end: 'top 60%',
          scrub: 1,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handlePlay = () => {
    audio?.playSoft();
    const v = videoRef.current;
    if (!v) return;
    if (playing) {
      v.pause();
      setPlaying(false);
    } else {
      v.play().catch(() => {});
      setPlaying(true);
    }
  };

  return (
    <section id="reel" ref={sectionRef} className="relative py-20 md:py-48 overflow-hidden">
      <div className="container-x">
        <div className="reel-header max-w-2xl mb-12 md:mb-16">
          <div className="reel-eyebrow eyebrow mb-8 flex items-center gap-3">
            <span className="num-display text-sm">05</span>
            <span className="w-8 h-px bg-amber/40" />
            <span>Reel</span>
          </div>
          <h2 className="reel-title text-huge font-extralight text-sand leading-[0.95]">
            רגע אחד.
            <br />
            <span className="text-amber italic font-light">בלי מילים.</span>
          </h2>
        </div>

        {/* Video frame — softer blend with background */}
        <div
          ref={wrapRef}
          className="relative aspect-video w-full rounded-[20px] overflow-hidden bg-bg-card/40 group"
          style={{
            willChange: 'clip-path',
            boxShadow: 'inset 0 0 80px rgba(10, 9, 8, 0.6), 0 0 100px -30px rgba(217, 132, 79, 0.15)',
          }}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 w-full h-full object-cover"
            playsInline
            muted
            loop
            preload="metadata"
            poster=""
            crossOrigin="anonymous"
          >
            <source
              src="https://videos.pexels.com/video-files/4434286/4434286-hd_1920_1080_25fps.mp4"
              type="video/mp4"
            />
            <source
              src="https://videos.pexels.com/video-files/3209163/3209163-uhd_2560_1440_25fps.mp4"
              type="video/mp4"
            />
          </video>

          {/* Animated fallback / ambient background (always visible behind video, blends through if video fails) */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <div
              className="absolute inset-0 animate-pulse-slow"
              style={{
                background: `
                  radial-gradient(ellipse 60% 50% at 30% 30%, rgba(217, 132, 79, 0.4), transparent 70%),
                  radial-gradient(ellipse 50% 40% at 70% 70%, rgba(166, 98, 56, 0.35), transparent 70%),
                  linear-gradient(135deg, #1F1B17 0%, #0A0908 100%)
                `,
              }}
            />
            <div
              className="absolute inset-0 opacity-50"
              style={{
                background: `repeating-linear-gradient(
                  90deg,
                  transparent 0px,
                  transparent 60px,
                  rgba(240, 166, 110, 0.04) 60px,
                  rgba(240, 166, 110, 0.04) 61px
                )`,
              }}
            />
          </div>

          {/* Dark overlay for legibility */}
          <div
            className={`absolute inset-0 z-10 transition-opacity duration-700 ${
              playing ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              background:
                'linear-gradient(180deg, rgba(10,9,8,0.35) 0%, rgba(10,9,8,0.2) 50%, rgba(10,9,8,0.7) 100%)',
            }}
          />

          {/* Play button */}
          <button
            onClick={handlePlay}
            className="absolute inset-0 z-20 flex items-center justify-center group/play"
            data-cursor
            aria-label={playing ? 'Pause reel' : 'Play reel'}
          >
            <div
              className={`relative flex items-center justify-center w-20 h-20 md:w-28 md:h-28 rounded-full
                         backdrop-blur-md bg-amber/15 border border-amber/40
                         transition-all duration-500
                         ${playing ? 'opacity-0 scale-90' : 'opacity-100 scale-100 group-hover/play:scale-110'}`}
            >
              <span
                className="absolute inset-0 rounded-full bg-amber/20"
                style={{ animation: 'ping 3s cubic-bezier(0, 0, 0.2, 1) infinite' }}
              />
              <svg
                viewBox="0 0 24 24"
                className="w-7 h-7 md:w-10 md:h-10 text-amber relative -mr-1"
                fill="currentColor"
              >
                <path d="M 8 5 L 19 12 L 8 19 Z" />
              </svg>
            </div>
          </button>

          {/* Caption */}
          <div className="absolute bottom-0 inset-x-0 z-20 p-5 md:p-7 flex items-end justify-between gap-4">
            <div className="text-ink/80">
              <div className="latin text-[10px] tracking-[0.3em] uppercase text-amber/80 mb-1">
                A Session · A Sound · A Stillness
              </div>
              <div className="text-sand text-[15px] md:text-base font-light">
                90 שניות מתוך מסע. כל היתר קורה ברגע.
              </div>
            </div>
            <div className="latin text-[10px] tracking-[0.3em] uppercase text-ink/40 hidden md:block">
              0:90 · loop
            </div>
          </div>

          {/* Subtle corner accents — barely there */}
          <span className="absolute top-4 left-4 w-4 h-4 border-t border-l border-amber/20 rounded-tl-md z-10" />
          <span className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-amber/20 rounded-br-md z-10" />
        </div>

        <p className="reel-caption text-center text-ink/45 text-sm font-light mt-6 max-w-xl mx-auto">
          ✦ הסרטון פיקטיבי לצורך הדמו. גרסה אמיתית: צילום מתוך סשן עם הסכמת המטופל/ת, ערוך בקצב נשימה.
        </p>
      </div>
    </section>
  );
}
