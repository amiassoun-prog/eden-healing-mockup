'use client';

import { useAudio } from './AudioEngine';

type Props = {
  variant?: 'nav' | 'fixed';
};

export function AudioToggle({ variant = 'nav' }: Props) {
  const audio = useAudio();
  if (!audio) return null;
  const { ambient, setAmbient, playSoft } = audio;

  const handle = () => {
    playSoft();
    setAmbient(!ambient);
  };

  if (variant === 'nav') {
    return (
      <button
        onClick={handle}
        className="relative flex items-center justify-center w-10 h-10 rounded-full
                 border border-ink/15 hover:border-amber/50 transition-all duration-400 group"
        data-cursor
        aria-label={ambient ? 'Mute ambient sound' : 'Play ambient sound'}
        title={ambient ? 'השתק' : 'הפעלת רקע סאונד'}
      >
        {ambient ? (
          <>
            <span className="absolute inset-0 rounded-full bg-amber/20 animate-ping" />
            <span className="relative flex items-center justify-center w-full h-full">
              <span className="w-1 h-3 bg-amber rounded-full mx-px animate-pulse" />
              <span
                className="w-1 h-4 bg-amber rounded-full mx-px animate-pulse"
                style={{ animationDelay: '0.15s' }}
              />
              <span
                className="w-1 h-2 bg-amber rounded-full mx-px animate-pulse"
                style={{ animationDelay: '0.3s' }}
              />
            </span>
          </>
        ) : (
          <svg viewBox="0 0 16 16" className="w-4 h-4 text-ink/60 group-hover:text-amber transition-colors">
            <path d="M3 6 L3 10 L6 10 L10 13 L10 3 L6 6 Z" fill="currentColor" />
          </svg>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handle}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 h-11 px-4 rounded-full
                 bg-bg-card/80 backdrop-blur-md border border-amber/20
                 text-[12px] tracking-tight text-ink/80 font-light
                 hover:border-amber/50 hover:text-amber transition-all duration-400 group"
      data-cursor
      aria-label={ambient ? 'Mute ambient sound' : 'Play ambient sound'}
    >
      <span className="latin tracking-widest">{ambient ? 'AMBIENT · ON' : 'PLAY AMBIENT'}</span>
    </button>
  );
}
