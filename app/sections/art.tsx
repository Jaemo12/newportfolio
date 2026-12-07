'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram } from '../components/brandIcons';
import { Headline } from '../components/headline';

// Titles are the artist's own captions from Instagram (@_grim_jaw_).
const works = [
  { src: '/art/gallery/n006.jpg', w: 1440, h: 1440, title: "Don't sweat the small stuff", medium: 'Graphite', post: 'DNJyRXTAzAt' },
  { src: '/art/gallery/n012.webp', w: 1440, h: 1211, title: 'The freedom of oblivion', medium: 'Charcoal and graphite', post: 'CsZ0989LGwS' },
  { src: '/art/gallery/n002.jpg', w: 1440, h: 1875, title: 'The usual', medium: 'Ink', post: 'DezTLATEUTR' },
  { src: '/art/gallery/n030.webp', w: 1440, h: 1800, title: 'Under the same sky at least', medium: 'Graphite', post: 'CZw5xyOBuPe' },
  { src: '/art/gallery/n022.webp', w: 1440, h: 1782, title: 'Out with lanterns looking for myself', medium: 'Coloured pencil', post: 'Celr17kBzsw' },
  { src: '/art/gallery/n005.jpg', w: 1440, h: 1440, title: 'Mundane', medium: 'Ink', post: 'DVpeZ8OjDFH' },
  { src: '/art/gallery/n019.webp', w: 648, h: 810, title: 'Half agony, half hope', medium: 'Coloured pencil and ink', post: 'Cjnm2YXLUdU' },
  { src: '/art/gallery/n028.webp', w: 1440, h: 1440, title: 'Be in awe of the little things', medium: 'Coloured pencil', post: 'CcKaja4sEO-' },
];

/**
 * On wide screens the paintings hang in a corridor you walk sideways by
 * scrolling; each one swings slightly as it passes. Narrow screens stack.
 */
const ArtPortfolio = () => {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current!.scrollWidth - window.innerWidth;
      const slide = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
      gsap.utils.toArray<HTMLElement>('[data-frame]').forEach((frame) => {
        gsap.fromTo(
          frame,
          { rotateY: -18, scale: 0.88 },
          {
            rotateY: 18,
            scale: 0.88,
            ease: 'none',
            keyframes: { '50%': { rotateY: 0, scale: 1 }, '100%': { rotateY: 18, scale: 0.88 } },
            scrollTrigger: { trigger: frame, containerAnimation: slide, start: 'left right', end: 'right left', scrub: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="overflow-hidden bg-ink lg:h-screen">
      <div ref={track} className="flex flex-col gap-20 px-6 py-24 sm:px-8 lg:h-full lg:w-max lg:flex-row lg:items-center lg:gap-24 lg:px-[8vw] lg:py-0">
        <div className="lg:w-[34rem] lg:shrink-0">
          <Headline>{'Drawing is the other half of what I do'}</Headline>
          <p className="mt-5 max-w-[44ch] text-lg text-paper-dim">A journey through hand-drawn worlds, where ink meets imagination.</p>
          <a
            href="https://instagram.com/_grim_jaw_"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-signal underline underline-offset-4 hover:text-bone"
          >
            <Instagram size={20} aria-hidden /> See more on Instagram
          </a>
        </div>

        {works.map((w, i) => (
          <figure key={w.src} className={`lg:shrink-0 lg:[perspective:1200px] ${i % 2 ? 'lg:translate-y-[3vh]' : 'lg:-translate-y-[3vh]'}`}>
            <a
              data-frame
              href={`https://www.instagram.com/_grim_jaw_/p/${w.post}/`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${w.title}, open on Instagram`}
              className="relative block w-full overflow-hidden rounded-sm border-[10px] border-bone shadow-[0_40px_90px_rgba(0,0,0,0.6)] lg:h-[60vh] lg:w-auto"
              style={{ aspectRatio: `${w.w} / ${w.h}` }}
            >
              <Image src={w.src} alt={`Drawing by Amit Samant: ${w.title}`} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </a>
            <figcaption className="mt-5 max-w-sm">
              <h3 className="text-xl font-bold leading-tight">{w.title}</h3>
              <p className="mt-1 text-sm text-signal">{w.medium}</p>
            </figcaption>
          </figure>
        ))}
        <div aria-hidden className="hidden w-[8vw] shrink-0 lg:block" />
      </div>
    </div>
  );
};

export default ArtPortfolio;
