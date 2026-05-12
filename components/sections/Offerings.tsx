'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Offering = {
  num: string;
  title: string;
  latin: string;
  duration: string;
  description: string;
  details: string[];
  scenario: string;
  icon: string;
};

const offerings: Offering[] = [
  {
    num: '01',
    title: 'סשן אישי',
    latin: 'One on One',
    duration: '75 דקות',
    scenario: 'בסטודיו או אצלך',
    icon: 'private',
    description:
      'מגיע/ה. נשכב/ת על מזרן. הראש על כרית, האוזניים פתוחות. 75 דקות שבהן הגוף יודע לעשות את העבודה לבד.',
    details: ['שיחה קצרה לפני', 'קערות קריסטל וטיבטיות', 'גונג מלא', 'שקט מודרך אחרי'],
  },
  {
    num: '02',
    title: 'אירוע חברתי',
    latin: 'Social Gathering',
    duration: '90 - 120 דקות',
    scenario: 'מסיבת רווקים, יום הולדת, מפגש חברות',
    icon: 'social',
    description:
      'חוויה משותפת לקבוצה של חברים. במקום לקנות עוד כוס יין, ערב שבו כולם מצליחים להירגע ביחד. רכך, עמוק ומחבר.',
    details: ['גמישות בכמות אנשים', 'מסע סאונד מלא', 'אופציה לתה וכיבוד', 'מתקיים אצלך / בסטודיו'],
  },
  {
    num: '03',
    title: 'סדנה לעסקים',
    latin: 'Corporate Workshop',
    duration: 'חצי / יום מלא',
    scenario: 'גיבוש צוות, אופ-סייט, יום בריאות',
    icon: 'corporate',
    description:
      'סדנה מלאה שמשלבת סאונד, נשימה ושיחה מונחית. הצוות יוצא רענן, מחובר ועם המון שיחות חדשות שלא היו קורות במשרד.',
    details: ['עד 30 משתתפים', 'תוכן מותאם לאופי הצוות', 'אופציה לרצף של מפגשים', 'הפקה מלאה — אנחנו דואגים להכל'],
  },
];

function Icon({ name }: { name: string }) {
  if (name === 'private') {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20 Q 12 14 19 20" />
      </svg>
    );
  }
  if (name === 'social') {
    return (
      <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="7" cy="9" r="2.5" />
        <circle cx="17" cy="9" r="2.5" />
        <circle cx="12" cy="7" r="2.5" />
        <path d="M3 20 Q 12 14 21 20" />
      </svg>
    );
  }
  // corporate
  return (
    <svg viewBox="0 0 24 24" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.2">
      <rect x="4" y="10" width="16" height="11" rx="1" />
      <path d="M8 10 V 6 H 16 V 10" />
      <line x1="9" y1="14" x2="9" y2="17" />
      <line x1="12" y1="14" x2="12" y2="17" />
      <line x1="15" y1="14" x2="15" y2="17" />
    </svg>
  );
}

export function Offerings() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title — fade in from below, plays once when entering view
      gsap.from('.off-title-word', {
        opacity: 0,
        y: 60,
        stagger: 0.1,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.off-title',
          start: 'top 85%',
          once: true,
        },
      });

      // Cards — start visible, subtle lift on entry. NO opacity:0 anymore.
      gsap.from('.off-card', {
        y: 40,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.off-track',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Sync indicator with scroll position — IntersectionObserver handles RTL correctly
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>('.off-card'));
    if (!cards.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Find the card with highest intersection ratio (most visible)
        let best: { idx: number; ratio: number } | null = null;
        entries.forEach((entry) => {
          const idx = cards.indexOf(entry.target as HTMLElement);
          if (idx === -1) return;
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.ratio)) {
            best = { idx, ratio: entry.intersectionRatio };
          }
        });
        if (best) setActive((best as { idx: number; ratio: number }).idx);
      },
      {
        root: track,
        threshold: [0.4, 0.6, 0.8, 0.95],
      }
    );

    cards.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelectorAll<HTMLElement>('.off-card')[i];
    if (!card) return;
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  return (
    <section id="offerings" ref={sectionRef} className="relative py-20 md:py-56 overflow-hidden">
      <div className="container-x">
        <div className="max-w-2xl mb-12 md:mb-20">
          <div className="eyebrow mb-8 flex items-center gap-3">
            <span className="num-display text-sm">02</span>
            <span className="w-8 h-px bg-amber/40" />
            <span>Offerings</span>
          </div>

          <h2 className="off-title text-huge font-extralight text-sand leading-[0.95]">
            <span className="off-title-word inline-block">שלוש</span>{' '}
            <span className="off-title-word inline-block">דרכים</span>
            <br />
            <span className="off-title-word inline-block text-amber italic font-light">להתחיל.</span>
          </h2>
        </div>
      </div>

      {/* Horizontal swipe track */}
      <div
        ref={trackRef}
        className="off-track relative flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 px-6 md:px-16
                   [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {/* Left padding spacer */}
        <div className="shrink-0 w-[5vw] md:w-[8vw]" aria-hidden />

        {offerings.map((o, i) => (
          <article
            key={o.num}
            className={`off-card group relative shrink-0 snap-center overflow-hidden
                       w-[82vw] sm:w-[58vw] md:w-[420px] lg:w-[460px]
                       h-[620px] md:h-[660px]
                       p-7 md:p-9 rounded-[28px] border
                       bg-gradient-to-br from-bg-line via-bg-card to-bg
                       transition-all duration-700
                       ${
                         active === i
                           ? 'border-amber/55 shadow-[0_0_60px_-15px_rgba(217,132,79,0.4)]'
                           : 'border-amber/30'
                       }`}
          >
            <div
              className={`absolute -top-10 -left-10 w-48 h-48 rounded-full transition-opacity duration-700 pointer-events-none ${
                active === i ? 'opacity-90' : 'opacity-25'
              }`}
              style={{
                background: 'radial-gradient(circle, rgba(217, 132, 79, 0.18), transparent 65%)',
              }}
            />

            <div className="relative flex flex-col h-full">
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-3">
                  <span className="num-display text-base">{o.num}</span>
                  <div className="w-9 h-9 flex items-center justify-center rounded-full border border-amber/30 text-amber">
                    <Icon name={o.icon} />
                  </div>
                </div>
                <span className="label-pill !py-1 !px-3 text-[10px] !tracking-tight">{o.duration}</span>
              </div>

              <h3 className="text-[clamp(2rem,4vw,2.75rem)] font-light text-sand mb-1 leading-[1.0] tracking-tight">
                {o.title}
              </h3>
              <div className="latin text-ink/35 text-[10px] tracking-[0.3em] uppercase mb-1">
                {o.latin}
              </div>
              <div className="text-ink/45 text-[12px] mb-6 font-light">
                {o.scenario}
              </div>

              <p className="text-ink/70 leading-relaxed font-light text-[15px] mb-7">
                {o.description}
              </p>

              <ul className="space-y-2.5 mb-8">
                {o.details.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-[13px] text-ink/60 font-light">
                    <span className="w-1 h-1 rounded-full bg-amber" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5 border-t border-amber/15">
                <a
                  href="#book"
                  className="inline-flex items-center gap-2 text-amber text-[14px] tracking-tight group/btn"
                  data-cursor
                >
                  <span>דברו איתנו</span>
                  <span className="transition-transform duration-500 group-hover/btn:-translate-x-1.5">←</span>
                </a>
                <div className="text-ink/30 text-[11px] mt-2 font-light">
                  ✦ הרכב משתנה — מחיר לפי שיחה
                </div>
              </div>
            </div>
          </article>
        ))}

        {/* Right padding spacer */}
        <div className="shrink-0 w-[5vw] md:w-[8vw]" aria-hidden />
      </div>

      {/* Indicators */}
      <div className="container-x">
        <div className="flex justify-center items-center gap-3 mt-8">
          {offerings.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-[2px] transition-all duration-500 rounded-full ${
                active === i ? 'w-14 bg-amber' : 'w-7 bg-ink/15 hover:bg-ink/30'
              }`}
              aria-label={`Offering ${i + 1}`}
              data-cursor
            />
          ))}
        </div>

        <div className="text-center mt-3 latin text-[10px] tracking-[0.3em] uppercase text-ink/30">
          {String(active + 1).padStart(2, '0')} / {String(offerings.length).padStart(2, '0')} · swipe
        </div>
      </div>
    </section>
  );
}
