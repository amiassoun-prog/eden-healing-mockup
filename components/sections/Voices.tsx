'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const testimonials = [
  {
    quote:
      'הגעתי עם כאב גב של שנתיים. יצאתי לא בלי כאב, אבל בלי הפחד מהכאב. זה משהו אחר.',
    name: 'נועה ל.',
    role: 'יוגה תרפיסטית',
    location: 'תל אביב',
  },
  {
    quote:
      'הגעתי סקפטי, שילמתי כי החברה שלי לחצה. אחרי 40 דקות התחלתי לבכות בלי לדעת על מה. שווה כל שקל.',
    name: 'אסף מ.',
    role: 'CTO',
    location: 'הרצליה',
  },
  {
    quote:
      'יום שישי בערב, מעגל קבוצתי. ישבנו תשעה אנשים שלא הכרנו. יצאתי משם בלי לזכור איך לחזור הביתה. הגוף ידע.',
    name: 'תמר ר.',
    role: 'פסיכותרפיסטית',
    location: 'ירושלים',
  },
  {
    quote:
      'אני מאזין למסעות אונליין כל בוקר, חודש שלישי. שינוי שקט, אבל הוא שם. הראש כבר לא מתעורר ב-5 כל יום.',
    name: 'יוני ק.',
    role: 'אמן ויוצר',
    location: 'באר שבע',
  },
];

export function Voices() {
  const sectionRef = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.voices-title-word', {
        opacity: 0,
        y: 80,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.voices-title',
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1.2,
        },
      });
    }, sectionRef);

    const t = setInterval(() => {
      setIdx((p) => (p + 1) % testimonials.length);
    }, 6800);

    return () => {
      ctx.revert();
      clearInterval(t);
    };
  }, []);

  return (
    <section
      id="voices"
      ref={sectionRef}
      className="relative py-20 md:py-56 overflow-hidden"
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(217, 132, 79, 0.1), transparent 70%)',
        }}
      />

      <div className="container-x relative">
        <div className="voices-title max-w-2xl mb-16 md:mb-20">
          <div className="eyebrow mb-8 flex items-center gap-3">
            <span className="num-display text-sm">04</span>
            <span className="w-8 h-px bg-amber/40" />
            <span>Voices</span>
          </div>
          <h2 className="text-huge font-extralight text-sand leading-[0.95]">
            <span className="voices-title-word inline-block">מה</span>{' '}
            <span className="voices-title-word inline-block">שאומרים</span>
            <br />
            <span className="voices-title-word inline-block text-amber italic font-light">אחרי</span>{' '}
            <span className="voices-title-word inline-block text-amber italic font-light">השקט.</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative min-h-[380px] md:min-h-[320px]">
          {testimonials.map((t, i) => (
            <blockquote
              key={i}
              className={`absolute inset-0 transition-all duration-1000 ease-out ${
                i === idx
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8 pointer-events-none'
              }`}
            >
              <div className="text-amber/30 text-[5rem] md:text-[6rem] leading-none mb-6 font-light" aria-hidden>
                &ldquo;
              </div>
              <p className="font-extralight text-[clamp(1.35rem,3vw,2.75rem)] text-ink/95 leading-[1.2] tracking-tight mb-10 md:mb-12">
                {t.quote}
              </p>
              <footer className="flex items-center gap-6">
                <div className="w-12 h-px bg-amber/60" />
                <div>
                  <div className="text-ink font-medium">{t.name}</div>
                  <div className="text-ink/50 text-sm tracking-tight font-light">
                    {t.role} · {t.location}
                  </div>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="flex justify-center gap-3 mt-14 md:mt-20">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-px transition-all duration-500 ${
                i === idx ? 'w-14 bg-amber' : 'w-6 bg-ink/15 hover:bg-ink/30'
              }`}
              aria-label={`עדות ${i + 1}`}
              data-cursor
            />
          ))}
        </div>
      </div>
    </section>
  );
}
