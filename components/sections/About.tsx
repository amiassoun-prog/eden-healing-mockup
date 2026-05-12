'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Waveform } from '@/components/Waveform';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-title .w', {
        opacity: 0,
        y: 100,
        rotateX: -30,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-title',
          start: 'top 85%',
          end: 'top 35%',
          scrub: 1.2,
        },
      });

      gsap.from('.about-body p', {
        opacity: 0,
        y: 40,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.about-body',
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        },
      });

      gsap.from('.manifest-line', {
        opacity: 0,
        y: 60,
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.manifest',
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: 1.5,
        },
      });

      gsap.from('.waveform-wrap', {
        scale: 0.9,
        opacity: 0.4,
        scrollTrigger: {
          trigger: '.waveform-wrap',
          start: 'top 80%',
          end: 'center 50%',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const manifestLines = [
    'כתפיים שעולות מעצמן',
    'נשימה רדודה',
    'מערכת עצבים שלא יודעת לעצור',
    'אז הצליל',
    'ופתאום הגוף נזכר.',
  ];

  return (
    <section id="about" ref={sectionRef} className="relative py-20 md:py-56">
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-12 md:gap-20 items-center mb-32 md:mb-40">
          <div className="md:col-span-5 order-2 md:order-1">
            <div className="eyebrow mb-8 flex items-center gap-3">
              <span className="num-display text-sm">01</span>
              <span className="w-8 h-px bg-amber/40" />
              <span>Resonance</span>
            </div>

            <h2 className="about-title text-huge font-extralight text-sand mb-10 [perspective:1000px] leading-[0.95]">
              <span className="w inline-block">כשהצליל</span>{' '}
              <span className="w inline-block">נכנס</span>
              <br />
              <span className="w inline-block">לתוך</span>{' '}
              <span className="w inline-block text-amber italic font-light">הגוף</span>
            </h2>

            <div className="about-body space-y-6 max-w-md">
              <p className="text-ink-dim leading-relaxed text-[17px] font-light">
                הוויברציה עוברת קודם כל דרך עצמות החזה. אחר כך הבטן. שעה
                אחרי הסשן, הראש מפסיק לחשוב על למחר.
              </p>
              <p className="text-ink-mute leading-relaxed text-[15px] font-light">
                הקערות, הגונגים והצ׳ימס הם כלים. עדן הוא המחזיק. הריפוי
                קורה בתוכך, ולא בגלל מישהו.
              </p>
            </div>
          </div>

          <div className="md:col-span-7 order-1 md:order-2">
            <div className="waveform-wrap relative aspect-square max-w-[600px] mx-auto">
              <div className="absolute inset-0 flex items-center justify-center">
                <Waveform />
              </div>
              <div className="absolute inset-8 border border-amber/15 rounded-full" />
              <div className="absolute inset-24 border border-amber/10 rounded-full animate-pulse-slow" />
              <div className="absolute inset-40 border border-amber/8 rounded-full" />

              <div className="label-pill absolute bottom-6 left-1/2 -translate-x-1/2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber" />
                <span className="latin text-xs tracking-wider">432 · 528 · 963 Hz</span>
              </div>
            </div>
          </div>
        </div>

        <div className="manifest flex flex-col items-center text-center gap-4 md:gap-6 mt-16 md:mt-24">
          {manifestLines.map((line, i) => (
            <span
              key={i}
              className={`manifest-line font-extralight text-[clamp(1.5rem,4vw,3.5rem)] tracking-tight leading-tight ${
                i === manifestLines.length - 1 ? 'text-amber' : 'text-ink/90'
              }`}
            >
              {line}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
