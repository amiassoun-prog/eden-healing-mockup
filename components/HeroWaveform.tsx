'use client';

import { useEffect, useRef } from 'react';
import { useAudio } from '@/components/audio/AudioEngine';

export function HeroWaveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audio = useAudio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;

    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (mouse.lastX > -9000) {
        mouse.vx = nx - mouse.lastX;
        mouse.vy = ny - mouse.lastY;
      }
      mouse.x = nx;
      mouse.y = ny;
      mouse.lastX = nx;
      mouse.lastY = ny;
    };
    const onTouch = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.touches[0].clientX - rect.left;
        mouse.y = e.touches[0].clientY - rect.top;
      }
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.vx = 0;
      mouse.vy = 0;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch);
    window.addEventListener('mouseleave', onLeave);

    // Ripples from clicks
    const ripples: { x: number; y: number; age: number; max: number }[] = [];
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        age: 0,
        max: 90,
      });
    };
    window.addEventListener('click', onClick);

    const particles: { x: number; y: number; vx: number; r: number; life: number; ttl: number }[] = [];
    const spawnParticle = () => {
      particles.push({
        x: W * (0.15 + Math.random() * 0.7),
        y: H / 2 + (Math.random() - 0.5) * H * 0.4,
        vx: 0.3 + Math.random() * 1.0,
        r: 0.5 + Math.random() * 1.6,
        life: 0,
        ttl: 120 + Math.random() * 160,
      });
    };

    let t = 0;
    let rafId = 0;
    let lastSpawn = 0;

    const render = () => {
      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2;
      const isMobile = W < 768;
      const barCount = isMobile ? 140 : 260;
      const barSpacing = (W * 0.92) / barCount;
      const sideMargin = (W - barSpacing * barCount) / 2;

      // Read audio FFT if available
      let audioData: Uint8Array | null = null;
      if (audio?.getAnalyserData) audioData = audio.getAnalyserData();
      const audioActive = audioData && audioData.some((v) => v > 0);

      // Expanding sound rings
      const ringCount = 6;
      for (let r = 0; r < ringCount; r++) {
        const phase = (t * 0.3 + r * 0.9) % 6;
        const radius = phase * (Math.min(W, H) * 0.14);
        const opacity = Math.max(0, 0.4 - phase * 0.07);
        if (opacity <= 0) continue;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 132, 79, ${opacity})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Halo
      const haloGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, W * 0.35);
      haloGrad.addColorStop(0, 'rgba(217, 132, 79, 0.22)');
      haloGrad.addColorStop(0.4, 'rgba(217, 132, 79, 0.06)');
      haloGrad.addColorStop(1, 'rgba(217, 132, 79, 0)');
      ctx.fillStyle = haloGrad;
      ctx.fillRect(0, 0, W, H);

      // Click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.age += 1;
        const p = r.age / r.max;
        if (p >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const rad = p * Math.max(W, H) * 0.6;
        ctx.beginPath();
        ctx.arc(r.x, r.y, rad, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(240, 166, 110, ${0.6 * (1 - p)})`;
        ctx.lineWidth = 2.5 * (1 - p);
        ctx.stroke();
      }

      // Mouse velocity influence
      const speed = Math.min(1, Math.hypot(mouse.vx, mouse.vy) / 30);
      mouse.vx *= 0.85;
      mouse.vy *= 0.85;

      const maxAmp = Math.min(H * 0.42, 320);
      const breath = Math.sin(t * 0.25) * 0.2 + 0.9;

      for (let i = 0; i < barCount; i++) {
        const x = sideMargin + i * barSpacing;
        const u = i / (barCount - 1);
        const distFromCenter = Math.abs(u - 0.5) * 2;
        const envelope = Math.pow(1 - distFromCenter, 1.5);

        const phase = (u - 0.5) * 18;
        const h1 = Math.sin(t * 1.4 + phase) * 0.55;
        const h2 = Math.sin(t * 0.9 + phase * 0.6) * 0.3;
        const h3 = Math.sin(t * 2.3 + phase * 0.35) * 0.18;
        const h4 = Math.sin(t * 0.55 + phase * 1.4) * 0.12;
        let amplitude = h1 + h2 + h3 + h4;

        // Audio reactive — mix FFT data
        if (audioData) {
          const bin = Math.floor((i / barCount) * audioData.length);
          const audioAmp = (audioData[bin] || 0) / 255;
          amplitude = amplitude * (0.4 + audioAmp * 0.9);
        }

        // Mouse proximity boost
        if (mouse.x > -9000) {
          const dx = x - mouse.x;
          const dy = cy - mouse.y;
          const dist = Math.hypot(dx, dy);
          const boost = Math.max(0, 1 - dist / 280);
          amplitude += boost * 0.6 + speed * boost * 0.4;
        }

        const height = Math.abs(amplitude) * maxAmp * envelope * breath + 6 * envelope;
        const heightRatio = Math.min(1, height / maxAmp);

        const grad = ctx.createLinearGradient(x, cy - height, x, cy + height);
        grad.addColorStop(0, `rgba(240, 166, 110, 0)`);
        grad.addColorStop(0.5, `rgba(240, 166, 110, ${0.95 * envelope})`);
        grad.addColorStop(1, `rgba(240, 166, 110, 0)`);

        const barWidth = 1.6;
        ctx.fillStyle = grad;
        ctx.fillRect(x - barWidth / 2, cy - height, barWidth, height * 2);

        if (heightRatio > 0.55 && envelope > 0.35) {
          ctx.fillStyle = `rgba(255, 230, 200, ${heightRatio * envelope})`;
          ctx.fillRect(x - 1, cy - height - 1, 2, 2);
          ctx.fillRect(x - 1, cy + height - 1, 2, 2);
        }
      }

      // Particles
      if (t - lastSpawn > 0.05) {
        for (let i = 0; i < (isMobile ? 1 : 3); i++) spawnParticle();
        lastSpawn = t;
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.life += 1;
        const fade = 1 - p.life / p.ttl;
        if (fade <= 0 || p.x > W) {
          particles.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 220, 180, ${fade * 0.7})`;
        ctx.shadowColor = '#F0A66E';
        ctx.shadowBlur = 8;
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Central core — react to audio; toned down to avoid blinding text overlap
      const audioBoost = audioActive && audioData
        ? (audioData.reduce((a, b) => a + b, 0) / audioData.length / 255) * 2
        : 0;
      const coreSize = 3 + Math.sin(t * 0.8) * 1.3 + audioBoost;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreSize * 5);
      coreGrad.addColorStop(0, 'rgba(240, 166, 110, 0.45)');
      coreGrad.addColorStop(0.4, 'rgba(217, 132, 79, 0.18)');
      coreGrad.addColorStop(1, 'rgba(217, 132, 79, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreSize * 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(cx, cy, coreSize, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(240, 166, 110, 0.7)';
      ctx.shadowColor = '#D9844F';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.shadowBlur = 0;

      // Beam
      const beamGrad = ctx.createLinearGradient(0, cy, W, cy);
      beamGrad.addColorStop(0, 'rgba(240, 166, 110, 0)');
      beamGrad.addColorStop(0.5, 'rgba(240, 166, 110, 0.4)');
      beamGrad.addColorStop(1, 'rgba(240, 166, 110, 0)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, cy - 0.5, W, 1);

      t += 0.018;
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick);
    };
  }, [audio]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{
        filter: 'drop-shadow(0 0 60px rgba(217, 132, 79, 0.35))',
      }}
    />
  );
}
