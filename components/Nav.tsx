'use client';

import { useEffect, useRef, useState } from 'react';
import { EdenWordmark } from '@/components/EdenWordmark';
import { AudioToggle } from '@/components/audio/AudioToggle';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const accum = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      lastY.current = y;

      setScrolled(y > 40);

      // Always visible near top of page
      if (y < 100) {
        setHidden(false);
        accum.current = 0;
        return;
      }

      // Direction tracking with accumulator to avoid jitter
      if (delta > 0) {
        accum.current = Math.max(0, accum.current + delta);
        if (accum.current > 60) setHidden(true);
      } else if (delta < 0) {
        accum.current = Math.min(0, accum.current + delta);
        if (accum.current < -30) setHidden(false);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500
                  ${scrolled ? 'py-3 backdrop-blur-xl bg-bg/65 border-b border-ink/5' : 'py-6'}
                  ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div className="container-x flex items-center justify-between gap-4">
        <div className="flex items-center gap-5">
          <EdenWordmark size={22} />
          <AudioToggle variant="nav" />
        </div>

        <ul className="hidden md:flex gap-9 text-[13px] tracking-tight text-ink/70 font-light">
          <li><a href="#about" className="hover:text-amber transition-colors duration-300" data-cursor>הסיפור</a></li>
          <li><a href="#offerings" className="hover:text-amber transition-colors duration-300" data-cursor>חוויות</a></li>
          <li><a href="#story" className="hover:text-amber transition-colors duration-300" data-cursor>עלי</a></li>
          <li><a href="#voices" className="hover:text-amber transition-colors duration-300" data-cursor>קולות</a></li>
        </ul>

        <a
          href="#book"
          className="inline-flex items-center gap-2.5 h-11 px-5 rounded-full bg-amber text-bg
                   font-medium text-[13px] tracking-tight
                   hover:bg-amber-light transition-all duration-400
                   shadow-[0_0_30px_-10px_rgba(217,132,79,0.6)]"
          data-cursor
        >
          <span>הזמנת מסע</span>
          <span aria-hidden>←</span>
        </a>
      </div>
    </nav>
  );
}
