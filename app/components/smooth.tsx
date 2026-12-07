'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './scrollToId';

/**
 * The one smooth-scroll engine (Lenis), driven by GSAP's ticker so
 * ScrollTrigger and the scroll position never drift apart. Skipped entirely
 * for visitors who prefer reduced motion.
 */
export const SmoothScroll = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ lerp: 0.11 });
    document.documentElement.style.scrollBehavior = 'auto';
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
  return null;
};
