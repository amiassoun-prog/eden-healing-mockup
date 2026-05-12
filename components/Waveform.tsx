'use client';

import { useEffect, useRef } from 'react';

export function Waveform() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    let t = 0;
    let rafId = 0;

    const render = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      // Concentric ripple rings
      for (let r = 0; r < 5; r++) {
        const radius = 60 + r * 50 + Math.sin(t * 0.5 + r * 0.7) * 8;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(217, 132, 79, ${0.14 - r * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Vertical waveform bars
      const bars = 60;
      const barWidth = 2;
      const spacing = (w - 40) / bars;
      const centerY = h / 2;

      for (let i = 0; i < bars; i++) {
        const x = 20 + i * spacing;
        const phase = (i / bars) * Math.PI * 4;
        const amplitude =
          Math.sin(t * 1.2 + phase) * 0.5 +
          Math.sin(t * 0.7 + phase * 0.5) * 0.3 +
          Math.sin(t * 2.1 + phase * 0.3) * 0.2;
        const distFromCenter = Math.abs(i - bars / 2) / (bars / 2);
        const envelope = 1 - Math.pow(distFromCenter, 2);
        const height = (Math.abs(amplitude) * 70 + 4) * envelope;

        const gradient = ctx.createLinearGradient(x, centerY - height, x, centerY + height);
        gradient.addColorStop(0, 'rgba(240, 166, 110, 0.0)');
        gradient.addColorStop(0.5, 'rgba(217, 132, 79, 0.9)');
        gradient.addColorStop(1, 'rgba(240, 166, 110, 0.0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(x - barWidth / 2, centerY - height, barWidth, height * 2);
      }

      // Central dot
      ctx.beginPath();
      ctx.arc(w / 2, centerY, 4 + Math.sin(t) * 1.5, 0, Math.PI * 2);
      ctx.fillStyle = '#F0A66E';
      ctx.shadowColor = '#D9844F';
      ctx.shadowBlur = 25;
      ctx.fill();
      ctx.shadowBlur = 0;

      t += 0.015;
      rafId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full"
      style={{ filter: 'drop-shadow(0 0 35px rgba(217, 132, 79, 0.2))' }}
    />
  );
}
