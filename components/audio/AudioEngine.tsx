'use client';

import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

type AudioState = {
  ready: boolean;
  ambient: boolean;
  setAmbient: (on: boolean) => void;
  playBell: (freq?: number) => void;
  playSoft: () => void;
  getAnalyserData: () => Uint8Array | null;
};

const AudioCtx = createContext<AudioState | null>(null);

export function useAudio() {
  const ctx = useContext(AudioCtx);
  return ctx;
}

export function AudioEngine({ children }: { children: React.ReactNode }) {
  const acRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataRef = useRef<Uint8Array | null>(null);
  const ambientNodesRef = useRef<{ osc: OscillatorNode; gain: GainNode; lfo: OscillatorNode; lfoGain: GainNode }[]>([]);
  const [ready, setReady] = useState(false);
  const [ambient, setAmbientState] = useState(false);

  const initContext = useCallback(() => {
    if (acRef.current) return acRef.current;
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    const ac = new AC();
    acRef.current = ac;

    const master = ac.createGain();
    master.gain.value = 0.5;
    master.connect(ac.destination);
    masterGainRef.current = master;

    const analyser = ac.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.85;
    analyser.connect(master);
    analyserRef.current = analyser;

    const data = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    dataRef.current = data;

    const ambientGain = ac.createGain();
    ambientGain.gain.value = 0; // start silent
    ambientGain.connect(analyser);
    ambientGainRef.current = ambientGain;

    setReady(true);
    return ac;
  }, []);

  const startAmbient = useCallback(() => {
    const ac = acRef.current;
    if (!ac || !ambientGainRef.current) return;
    if (ambientNodesRef.current.length) return; // already playing

    // Singing bowl-inspired drone: fundamental + harmonics at slight detune
    // Fundamental near 256Hz (Cymatic-relevant low-mid), partials at integer ratios
    const partials = [
      { freq: 128, gain: 0.18, lfoRate: 0.08, lfoDepth: 0.4 },   // sub
      { freq: 256, gain: 0.22, lfoRate: 0.11, lfoDepth: 0.6 },   // fundamental
      { freq: 384, gain: 0.14, lfoRate: 0.07, lfoDepth: 0.5 },   // 3rd harmonic
      { freq: 512, gain: 0.10, lfoRate: 0.13, lfoDepth: 0.4 },   // octave
      { freq: 768, gain: 0.06, lfoRate: 0.09, lfoDepth: 0.3 },   // perfect fifth
    ];

    partials.forEach(({ freq, gain, lfoRate, lfoDepth }) => {
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq + (Math.random() - 0.5) * 1.2; // slight detune

      const g = ac.createGain();
      g.gain.value = 0;

      // Slow LFO for breath-like amplitude modulation
      const lfo = ac.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = lfoRate;
      const lfoGain = ac.createGain();
      lfoGain.gain.value = gain * lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);

      // Base level
      g.gain.value = gain * (1 - lfoDepth);
      // Fade in over 2.5s
      g.gain.linearRampToValueAtTime(g.gain.value, ac.currentTime + 0.01);

      osc.connect(g);
      g.connect(ambientGainRef.current!);

      osc.start();
      lfo.start();

      ambientNodesRef.current.push({ osc, gain: g, lfo, lfoGain });
    });

    // Fade in master ambient
    ambientGainRef.current.gain.cancelScheduledValues(ac.currentTime);
    ambientGainRef.current.gain.setValueAtTime(0, ac.currentTime);
    ambientGainRef.current.gain.linearRampToValueAtTime(0.55, ac.currentTime + 2.5);
  }, []);

  const stopAmbient = useCallback(() => {
    const ac = acRef.current;
    if (!ac || !ambientGainRef.current) return;
    ambientGainRef.current.gain.cancelScheduledValues(ac.currentTime);
    ambientGainRef.current.gain.linearRampToValueAtTime(0, ac.currentTime + 1.2);
    setTimeout(() => {
      ambientNodesRef.current.forEach(({ osc, lfo }) => {
        try { osc.stop(); } catch {}
        try { lfo.stop(); } catch {}
      });
      ambientNodesRef.current = [];
    }, 1300);
  }, []);

  const setAmbient = useCallback(
    (on: boolean) => {
      const ac = initContext();
      if (!ac) return;
      if (ac.state === 'suspended') ac.resume();
      if (on) startAmbient();
      else stopAmbient();
      setAmbientState(on);
    },
    [initContext, startAmbient, stopAmbient]
  );

  const playBell = useCallback(
    (baseFreq = 528) => {
      const ac = initContext();
      if (!ac || !analyserRef.current) return;
      if (ac.state === 'suspended') ac.resume();

      // Bell: fundamental + inharmonic partials with exponential decay
      const now = ac.currentTime;
      const partials = [
        { mult: 1.0, gain: 0.45, decay: 4.5 },
        { mult: 2.76, gain: 0.18, decay: 2.8 },
        { mult: 5.4, gain: 0.10, decay: 1.6 },
        { mult: 8.93, gain: 0.05, decay: 0.9 },
      ];
      const out = ac.createGain();
      out.gain.value = 1;
      out.connect(analyserRef.current);

      partials.forEach(({ mult, gain, decay }) => {
        const osc = ac.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = baseFreq * mult;

        const g = ac.createGain();
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(gain, now + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, now + decay);

        osc.connect(g);
        g.connect(out);

        osc.start(now);
        osc.stop(now + decay + 0.1);
      });

      // Subtle noise burst at attack for realism
      const noise = ac.createBufferSource();
      const noiseBuf = ac.createBuffer(1, ac.sampleRate * 0.08, ac.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() - 0.5) * (1 - i / data.length);
      noise.buffer = noiseBuf;

      const noiseFilter = ac.createBiquadFilter();
      noiseFilter.type = 'highpass';
      noiseFilter.frequency.value = 2000;

      const noiseGain = ac.createGain();
      noiseGain.gain.value = 0.06;

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(out);
      noise.start(now);
    },
    [initContext]
  );

  const playSoft = useCallback(() => {
    const ac = initContext();
    if (!ac || !analyserRef.current) return;
    if (ac.state === 'suspended') ac.resume();

    const now = ac.currentTime;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.4);

    const g = ac.createGain();
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

    osc.connect(g);
    g.connect(analyserRef.current);

    osc.start(now);
    osc.stop(now + 0.55);
  }, [initContext]);

  const getAnalyserData = useCallback(() => {
    const a = analyserRef.current;
    const d = dataRef.current;
    if (!a || !d) return null;
    a.getByteFrequencyData(d as Uint8Array<ArrayBuffer>);
    return d;
  }, []);

  // Init on first user interaction
  useEffect(() => {
    const onFirst = () => {
      initContext();
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
    };
    window.addEventListener('pointerdown', onFirst, { once: true });
    window.addEventListener('keydown', onFirst, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirst);
      window.removeEventListener('keydown', onFirst);
    };
  }, [initContext]);

  return (
    <AudioCtx.Provider value={{ ready, ambient, setAmbient, playBell, playSoft, getAnalyserData }}>
      {children}
    </AudioCtx.Provider>
  );
}
