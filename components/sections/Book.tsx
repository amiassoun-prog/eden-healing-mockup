'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Book() {
  const sectionRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.book-title .w', {
        opacity: 0,
        y: 80,
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.book-title',
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1.2,
        },
      });

      gsap.from('.book-other', {
        opacity: 0,
        y: 30,
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.book-content',
          start: 'top 70%',
          end: 'top 30%',
          scrub: 1.4,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSent(true);
  };

  return (
    <section
      id="book"
      ref={sectionRef}
      className="relative py-20 md:py-56 overflow-hidden"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[700px] h-[700px] md:w-[1000px] md:h-[1000px] rounded-full animate-breathe"
          style={{
            background: 'radial-gradient(circle, rgba(217, 132, 79, 0.15), transparent 65%)',
          }}
        />
      </div>

      <div className="book-content container-x relative text-center max-w-4xl mx-auto">
        <div className="book-other eyebrow mb-10 flex items-center justify-center gap-3">
          <span className="inline-block w-10 h-px bg-amber/50" />
          <span>Get in touch</span>
          <span className="inline-block w-10 h-px bg-amber/50" />
        </div>

        <h2 className="book-title text-mega font-extralight text-sand mb-20 md:mb-24"
            style={{ lineHeight: '1.1' }}
        >
          <span className="w inline-block">קח</span>{' '}
          <span className="w inline-block">75</span>{' '}
          <span className="w inline-block">דקות</span>
          <br />
          <span className="w inline-block text-amber italic font-light">לעצמך.</span>
        </h2>

        <p className="book-other text-ink-dim text-[17px] md:text-lg leading-relaxed mb-20 md:mb-24 font-light max-w-xl mx-auto">
          השאר/י כתובת. אחזור תוך 24 שעות עם תאריך פנוי, פרטים על המקום,
          ושיחה קצרה לפני שמסכמים.
        </p>

        {!sent ? (
          <form
            onSubmit={submit}
            className="book-other flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="האימייל שלך"
              className="flex-1 h-16 px-7 bg-bg-card/70 border border-ink/15 rounded-full
                       text-ink placeholder:text-ink/40 outline-none text-[16px] font-light
                       focus:border-amber/50 focus:bg-bg-card/90 transition-all duration-500"
              data-cursor
            />
            <button type="submit" className="btn-primary !h-16" data-cursor>
              <span>שליחה</span>
              <span aria-hidden>←</span>
            </button>
          </form>
        ) : (
          <div className="book-other max-w-2xl mx-auto px-8 py-5 border border-amber/30 rounded-full bg-bg-card/60">
            <p className="text-amber font-light">
              ✦ קיבלתי. אחזור אליך בשעות הקרובות.
            </p>
          </div>
        )}

        <div className="book-other mt-20 md:mt-24 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-ink/45 font-light">
          <a href="https://wa.me/972500000000" className="hover:text-amber transition-colors flex items-center gap-2" data-cursor>
            <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
            וואטסאפ — תגובה מהירה
          </a>
          <a href="tel:+972500000000" className="hover:text-amber transition-colors latin" data-cursor>
            050-000-0000
          </a>
          <a href="mailto:hello@eden-sound.co.il" className="hover:text-amber transition-colors latin" data-cursor>
            hello@eden-sound.co.il
          </a>
        </div>
      </div>
    </section>
  );
}
