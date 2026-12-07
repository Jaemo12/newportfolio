'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { Headline } from '../components/headline';

interface Item {
  name: string;
  what: string;
  stack: string;
  year: string;
  img?: string;
  href?: string;
}

const projects: Item[] = [
  { name: 'Orbital Salvage', what: 'Zero-g salvage of a station falling out of orbit.', stack: 'Three.js · Rapier · Blender', year: 'Game', img: '/work/orbital.jpg' },
  { name: 'Emberfall', what: 'A gothic action platformer: eight heroes, four stages and a boss.', stack: 'Phaser · TypeScript', year: 'Game', img: '/work/ember.jpg' },
  { name: 'Dual Horizon', what: 'Two-player co-op for playing together from far apart.', stack: 'JavaScript · WebSockets', year: 'Game', img: '/work/dual.jpg' },
  {
    name: 'PokéPack Ripper',
    what: 'A card pack opening simulator and battle arena. Unofficial fan project.',
    stack: 'HTML · CSS · JavaScript',
    year: 'Web app',
    img: '/work/pokepack.jpg',
    href: 'https://pokepack-ripper.onrender.com',
  },
  {
    name: 'Wildwood Learning',
    what: 'A storefront for print-and-go science units for homeschool families.',
    stack: 'HTML · CSS · JavaScript',
    year: 'Website',
    img: '/work/wildwood.jpg',
    href: 'https://wildwood-learning.netlify.app',
  },
  { name: 'Stock Scout', what: 'Ranks US and Indian stocks with reasons, risks and honest ranges.', stack: 'Node.js · Express', year: 'Tool' },
  { name: 'distro', what: 'Give it a URL, get back where to share it and what each community allows.', stack: 'TypeScript', year: 'Tool' },
];

/**
 * An index, not a table: rows reveal on scroll, and on a mouse a preview of
 * the hovered project floats after the pointer, tilting with its speed.
 */
const More = () => {
  const root = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    const el = float.current;
    if (!el || !window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
    const r = gsap.quickTo(el, 'rotation', { duration: 0.6, ease: 'power3' });
    let last = 0;
    const move = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      r(gsap.utils.clamp(-12, 12, (e.clientX - last) * 0.6));
      last = e.clientX;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-row]').forEach((row) => {
        gsap.from(row, { yPercent: 60, opacity: 0, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: row, start: 'top 92%' } });
      });
    });
    return () => mm.revert();
  }, []);

  const shown = hover !== null && projects[hover].img;

  return (
    <div ref={root} className="mx-auto max-w-7xl px-6 py-28 sm:px-8 md:py-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Headline>{'More things I made'}</Headline>
        <p className="max-w-xs text-base text-paper-dim">Games, tools and sites built after hours. Hover to peek.</p>
      </div>

      <ul className="mt-16 border-t border-bone/25" onMouseLeave={() => setHover(null)}>
        {projects.map((p, i) => {
          const inner = (
            <>
              <span className="display !text-[clamp(2.25rem,5.5vw,4.5rem)] transition-transform duration-500 ease-out group-hover:translate-x-4">
                {p.name}
              </span>
              <span className="text-base text-paper-dim md:col-span-4">{p.what}</span>
              <span className="flex items-center justify-between gap-4 text-sm md:col-span-2 md:justify-end">
                <span className="opacity-70">{p.year}</span>
                {p.href ? (
                  <ArrowUpRight size={26} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                ) : (
                  <span className="w-[26px]" />
                )}
              </span>
              {p.img && (
                <span className="relative mt-2 block aspect-[16/9] w-full overflow-hidden rounded-md md:hidden">
                  <Image src={p.img} alt="" fill sizes="100vw" className="object-cover" />
                </span>
              )}
            </>
          );
          const cls = `group grid items-center gap-2 py-7 transition-opacity duration-300 md:grid-cols-12 md:gap-8 [&>span:first-child]:md:col-span-6 ${
            hover !== null && hover !== i ? 'md:opacity-35' : ''
          }`;
          return (
            <li key={p.name} className="overflow-hidden border-b border-bone/25" onMouseEnter={() => setHover(i)}>
              <div data-row>
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <div
        ref={float}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[70] hidden md:block"
      >
        <div
          className={`relative aspect-[16/10] w-[26rem] overflow-hidden rounded-lg shadow-[0_30px_80px_rgba(0,0,0,0.6)] transition-[opacity,transform] duration-300 ${
            shown ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
          }`}
        >
        {projects.map((p, i) =>
          p.img ? (
            <Image
              key={p.name}
              src={p.img}
              alt=""
              fill
              sizes="420px"
              className={`object-cover transition-opacity duration-300 ${hover === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ) : null
        )}
        </div>
      </div>
    </div>
  );
};

export default More;
