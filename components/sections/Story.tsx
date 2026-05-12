'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vertical strips: visible by default, slide in subtly on scroll for editorial feel
      gsap.fromTo(
        '.strip',
        (i: number) => ({ yPercent: i % 2 === 0 ? -10 : 10 }),
        {
          yPercent: 0,
          ease: 'power2.out',
          stagger: { each: 0.08, from: 'random' },
          scrollTrigger: {
            trigger: '.portrait-wrap',
            start: 'top 90%',
            end: 'top 50%',
            scrub: 1.2,
          },
        }
      );

      // ClipPath mask wipe over the entire portrait
      gsap.fromTo(
        '.portrait-wrap',
        { clipPath: 'inset(10% 10% 10% 10%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.portrait-wrap',
            start: 'top 90%',
            end: 'top 40%',
            scrub: 1.2,
          },
        }
      );

      // Title words come in with horizontal slide
      gsap.from('.story-eyebrow', {
        opacity: 0,
        x: -40,
        scrollTrigger: {
          trigger: '.story-content',
          start: 'top 75%',
          end: 'top 50%',
          scrub: 1,
        },
      });

      gsap.from('.story-title .tword', {
        opacity: 0,
        x: 60,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.story-title',
          start: 'top 75%',
          end: 'top 35%',
          scrub: 1.2,
        },
      });

      gsap.from('.story-para', {
        opacity: 0,
        y: 30,
        stagger: 0.18,
        scrollTrigger: {
          trigger: '.story-paras',
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: 1.2,
        },
      });

      gsap.from('.story-credential', {
        opacity: 0,
        y: 20,
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.story-credentials',
          start: 'top 90%',
          end: 'bottom 70%',
          scrub: 1,
        },
      });

      // Number counter for sessions — once, no reverse, no double-fire
      const counterEl = sectionRef.current?.querySelector('.story-counter') as HTMLElement | null;
      if (counterEl) {
        let started = false;
        ScrollTrigger.create({
          trigger: counterEl,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (started) return;
            started = true;
            const obj = { v: 0 };
            gsap.to(obj, {
              v: 1247,
              duration: 2.0,
              ease: 'power2.out',
              onUpdate: () => {
                counterEl.textContent = Math.floor(obj.v).toLocaleString();
              },
            });
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Generate 8 vertical strips that compose the portrait
  const stripCount = 8;
  const strips = Array.from({ length: stripCount }, (_, i) => i);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative py-20 md:py-56 overflow-hidden"
    >
      <div className="container-x grid md:grid-cols-12 gap-12 md:gap-20 items-center">
        <div className="md:col-span-5">
          {/* Portrait built from vertical strips */}
          <div className="portrait-wrap relative aspect-[3/4] max-w-[440px] mx-auto md:mx-0 overflow-hidden rounded-[6px]"
               style={{ background: 'linear-gradient(180deg, #1F1B17 0%, #0A0908 100%)' }}>
            {/* Base portrait — always visible behind strips */}
            <div className="absolute inset-0 pointer-events-none">
              <svg viewBox="0 0 400 533" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <radialGradient id="basePortrait" cx="50%" cy="35%">
                    <stop offset="0%" stopColor="#F0A66E" stopOpacity="0.55" />
                    <stop offset="35%" stopColor="#D9844F" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#0A0908" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="400" height="533" fill="url(#basePortrait)" />
                <ellipse cx="200" cy="200" rx="120" ry="160" fill="#A66238" opacity="0.18" />
                <ellipse cx="200" cy="190" rx="60" ry="72" fill="#13110F" opacity="0.85" />
                <path
                  d="M 100 295 Q 200 248 300 295 L 300 533 L 100 533 Z"
                  fill="#13110F"
                  opacity="0.8"
                />
              </svg>
            </div>
            <div className="absolute inset-0 flex">
              {strips.map((i) => (
                <div
                  key={i}
                  className="strip relative flex-1 overflow-hidden"
                  style={{ willChange: 'transform, opacity' }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      width: `${stripCount * 100}%`,
                      transform: `translateX(-${i * (100 / stripCount)}%)`,
                      backgroundImage: `
                        radial-gradient(ellipse 30% 40% at 50% 35%, rgba(240, 166, 110, 0.5), rgba(217, 132, 79, 0.2) 40%, transparent 75%),
                        radial-gradient(ellipse 22% 28% at 50% 35%, rgba(166, 98, 56, 0.45), transparent 70%),
                        linear-gradient(180deg, #1F1B17 0%, #0A0908 100%)
                      `,
                    }}
                  >
                    {/* Subtle silhouette */}
                    <svg viewBox="0 0 400 533" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
                      <ellipse cx="200" cy="190" rx="55" ry="68" fill="#13110F" opacity="0.85" />
                      <path
                        d="M 110 290 Q 200 245 290 290 L 290 533 L 110 533 Z"
                        fill="#13110F"
                        opacity="0.75"
                      />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle frame overlay */}
            <div className="absolute inset-0 ring-1 ring-inset ring-amber/15 pointer-events-none" />
            <div className="absolute bottom-5 left-5 latin text-[10px] tracking-[0.3em] uppercase text-ink/45 z-10">
              Eden · est. 2018
            </div>
          </div>
        </div>

        <div className="story-content md:col-span-7">
          <div className="story-eyebrow eyebrow mb-8 flex items-center gap-3">
            <span className="num-display text-sm">03</span>
            <span className="w-8 h-px bg-amber/40" />
            <span>The Practice</span>
          </div>

          <h2 className="story-title text-huge font-extralight text-sand mb-10 leading-[0.95]">
            <span className="tword inline-block">עדן.</span>
            <br />
            <span className="tword inline-block text-amber italic font-light">בלי</span>{' '}
            <span className="tword inline-block text-amber italic font-light">הילה.</span>
          </h2>

          <div className="story-paras space-y-6 text-ink/70 leading-relaxed font-light text-[17px] max-w-xl">
            <p className="story-para">
              2018. סדנה ב-Lindenstraße בברלין. ידידה גררה אותי בכוח. הגעתי
              עצבני, יצאתי בשתיקה. שבועיים לקח לי להבין מה קרה שם.
            </p>
            <p className="story-para">
              חזרתי ארצה. שילמתי 14 חודשים על הכשרה אחת באוקלנד ואחר כך עוד 8
              בלונדון. למדתי שהצליל הוא קצה הקרחון, ושמה שעובד באמת זה פחות
              ממה שחשבתי.
            </p>
            <p className="story-para text-amber/90 text-[clamp(1.2rem,2vw,1.75rem)] font-extralight leading-snug pt-2">
              ״אני לא מטפל בך. אני מחזיק את החדר בזמן שאת/ה זוכר/ת.״
            </p>
          </div>

          <div className="story-credentials mt-12 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-6 text-[13px] text-ink/55">
            <div className="story-credential">
              <div className="eyebrow !text-[10px] mb-2">Trained in</div>
              <div className="font-light">Berlin · Auckland · London</div>
            </div>
            <div className="story-credential">
              <div className="eyebrow !text-[10px] mb-2">Sessions</div>
              <div className="font-light latin text-amber text-2xl flex items-baseline gap-1">
                <span className="story-counter tabular-nums inline-block min-w-[3.2ch] text-right">0</span>
                <span className="text-amber/60 text-sm">+</span>
              </div>
            </div>
            <div className="story-credential">
              <div className="eyebrow !text-[10px] mb-2">Active since</div>
              <div className="font-light latin">2019, בתל אביב</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
