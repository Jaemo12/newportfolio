'use client';

import React, { useEffect, useRef } from 'react';

// pigments picked from the eye painting in the hero
const PIGMENTS = ['#ff5a1f', '#e0218a', '#7b2ff7', '#1fa8e0', '#2ec27e', '#ffb81c'];

interface Point {
  x: number;
  y: number;
  t: number;
  w: number;
  c: string;
}

/**
 * Moving the mouse paints a soft brush stroke that dries away in under a
 * second. Mouse devices only; the loop sleeps when nothing is wet.
 */
export const PaintTrail = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;

    const LIFE = 700;
    let points: Point[] = [];
    let raf = 0;
    let travelled = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < LIFE);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      ctx.lineCap = 'round';
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        if (b.t - a.t > 90) continue;
        const dry = 1 - (now - b.t) / LIFE;
        ctx.strokeStyle = b.c;
        ctx.globalAlpha = dry * 0.75;
        ctx.lineWidth = b.w * dry;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        // two thin bristles beside the main stroke
        ctx.globalAlpha = dry * 0.4;
        ctx.lineWidth = 1.5;
        for (const off of [-0.8, 0.8]) {
          ctx.beginPath();
          ctx.moveTo(a.x + off * a.w, a.y + off * a.w * 0.6);
          ctx.lineTo(b.x + off * b.w, b.y + off * b.w * 0.6);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = points.length ? requestAnimationFrame(draw) : 0;
    };

    const move = (e: PointerEvent) => {
      const last = points[points.length - 1];
      const d = last ? Math.hypot(e.clientX - last.x, e.clientY - last.y) : 0;
      travelled += d;
      points.push({
        x: e.clientX,
        y: e.clientY,
        t: performance.now(),
        w: Math.max(5, 20 - d * 0.18), // a fast flick paints thinner
        c: PIGMENTS[Math.floor(travelled / 320) % PIGMENTS.length],
      });
      if (!raf) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[75] h-full w-full mix-blend-screen" />;
};
