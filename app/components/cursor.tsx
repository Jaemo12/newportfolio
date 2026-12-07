'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * A ring that trails the pointer and swells over anything clickable. It is
 * an extra: the normal cursor stays, and touch devices never see it.
 */
export const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' });
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const hot = (e.target as Element).closest?.('a,button,[role="button"],input,textarea');
      gsap.to(el, { opacity: 1, scale: hot ? 2.4 : 1, duration: 0.3, overwrite: 'auto' });
    };
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border-2 border-white opacity-0 mix-blend-difference"
    />
  );
};
