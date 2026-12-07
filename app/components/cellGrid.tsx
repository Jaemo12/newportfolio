'use client';

import React, { useEffect, useRef } from 'react';

interface Cell {
  x: number;
  y: number;
  load: number;
  target: number;
}

/**
 * Illustration of the AT&T work: a field of cells. One overloads (orange),
 * hands traffic to its neighbours, then every cell returns to baseline.
 */
export const CellGrid = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let cells: Cell[] = [];
    let R = 30;
    let W = 0;
    let H = 0;
    let hot = -1;
    let phase = 0;
    let neighbours: number[] = [];

    const hex = (x: number, y: number, r: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i - Math.PI / 2;
        ctx[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a));
      }
      ctx.closePath();
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, W, H);
      for (const c of cells) {
        c.load += (c.target - c.load) * 0.06;
        hex(c.x, c.y, R - 3);
        ctx.fillStyle = `rgba(255,77,26,${Math.max(0, c.load - 0.02)})`;
        ctx.fill();
        ctx.strokeStyle = 'rgba(241,238,230,0.28)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (hot >= 0 && phase === 2) {
        ctx.strokeStyle = '#f1eee6';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 6]);
        ctx.lineDashOffset = -time / 40;
        for (const n of neighbours) {
          ctx.beginPath();
          ctx.moveTo(cells[hot].x, cells[hot].y);
          ctx.lineTo(cells[n].x, cells[n].y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
    };

    const step = () => {
      if (!cells.length) return;
      phase = (phase + 1) % 4;
      if (phase === 1) {
        hot = Math.floor(Math.random() * cells.length);
        cells[hot].target = 1;
        neighbours = cells
          .map((c, i) => ({ i, d: Math.hypot(c.x - cells[hot].x, c.y - cells[hot].y) }))
          .filter((n) => n.i !== hot && n.d < R * 1.9)
          .map((n) => n.i);
      } else if (phase === 2) {
        cells[hot].target = 0.4;
        neighbours.forEach((n) => (cells[n].target = 0.4));
      } else if (phase === 3) {
        cells.forEach((c) => (c.target = 0.15));
      }
    };

    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = Math.max(20, W / 15);
      cells = [];
      const dx = R * Math.sqrt(3);
      const dy = R * 1.5;
      for (let row = 0; row * dy + R * 2 <= H; row++) {
        for (let col = 0; col * dx + (row % 2 ? dx / 2 : 0) + dx <= W; col++) {
          cells.push({ x: col * dx + (row % 2 ? dx / 2 : 0) + dx / 2, y: row * dy + R, load: 0.15, target: 0.15 });
        }
      }
      hot = -1;
      phase = 0;
      // start mid-story: one cell already overloaded
      step();
      cells.forEach((c) => (c.load = c.target));
      draw(0);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    let raf = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    let visible = false;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (!reduce) {
      timer = setInterval(() => visible && step(), 900);
      const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        if (visible) draw(t);
      };
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(timer);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <figure>
      <canvas ref={ref} role="img" aria-label="Animation of a cell overloading, sharing traffic with its neighbours, then reverting" className="aspect-[4/3] w-full" />
      <figcaption className="mt-3 text-sm text-paper-dim">Illustration: overload, mitigate, revert.</figcaption>
    </figure>
  );
};
