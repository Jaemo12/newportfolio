'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { Headline } from '../components/headline';

interface Study {
  name: string;
  line: string;
  body: string;
  points: string[];
  stack: string;
  image: string;
  alt: string;
  live?: string;
  source?: string;
  // each chapter takes its colours from the product itself
  bg: string;
  fg: string;
  accent: string;
}

const studies: Study[] = [
  {
    name: 'JournAI',
    live: 'https://journalapp-cyan.vercel.app',
    line: 'Your moods have tides.',
    body: 'A private journal and mood tracker that draws how you have been as a tide chart. Everything you write stays in your own browser.',
    points: [
      'A small in-browser AI model tags the feelings in each entry, so writing never leaves the device',
      'Trends, calendar and a 13-week heatmap of what lines up with better days',
      'Installable, works offline, with optional password-locked backups',
    ],
    stack: 'Next.js · React · in-browser ML · Gemini (optional)',
    image: '/work/journai.jpg',
    alt: 'JournAI home screen with a week of moods drawn as a tide chart',
    bg: '#08263d',
    fg: '#eef6fa',
    accent: '#6fc0ec',
  },
  {
    name: 'BeatLab',
    live: 'https://beatlab-zeta.vercel.app',
    line: 'Make a real beat in the browser.',
    body: 'A beat maker where every sound is synthesized in code. No samples, no licences, and what you hear is exactly what you export.',
    points: [
      '16-step sequencer, eight patterns and song arrangements up to 64 bars',
      'Drums, bass, chords and lead, with genre presets from lo-fi to desi tabla',
      'No backend: the project autosaves in your browser',
    ],
    stack: 'Next.js · TypeScript · Web Audio API',
    image: '/work/beatlab.jpg',
    alt: 'BeatLab landing page with a coloured step sequencer',
    bg: '#17131f',
    fg: '#f4efff',
    accent: '#d3c4ff',
  },
  {
    name: 'Neon Arena',
    live: 'https://neon-arena-mysd.onrender.com',
    line: 'A shooter you send as a link.',
    body: 'A multiplayer first-person shooter that runs in the browser. Play against bots or invite friends into a room.',
    points: [
      'The host’s browser runs the match; a small WebSocket server only relays, so it fits free hosting',
      'Bots with personalities that buy gear, throw utility and call out enemies',
      'Three modes, including round-based Demolition with its own economy',
    ],
    stack: 'JavaScript · Three.js · Node.js · WebSockets',
    image: '/work/arena.jpg',
    alt: 'Neon Arena lobby over a sunset city map',
    source: 'https://github.com/Jaemo12/game1',
    bg: '#251233',
    fg: '#fbeefa',
    accent: '#ff7ad9',
  },
  {
    name: 'Job Radar',
    live: 'https://job-radar-woad-nine.vercel.app',
    line: 'The job hunt, on autopilot.',
    body: 'Software roles at companies with a history of visa filings, in the US and India, checked every six hours.',
    points: [
      'Hundreds of live listings filtered by location, experience and sponsorship wording',
      'Tracks what you applied to and flags what is new since your last visit',
    ],
    stack: 'Next.js · React · Vercel Blob',
    image: '/work/jobradar.jpg',
    alt: 'Job Radar listing board with filters and live counts',
    bg: '#10201a',
    fg: '#eaf5ee',
    accent: '#86d4ab',
  },
  {
    name: 'Ship or Slop',
    live: 'https://ship-or-slop-six.vercel.app',
    line: 'The good stuff built with AI.',
    body: 'A community leaderboard for AI-built apps, ranked by people who actually opened them, plus a guessing game.',
    points: ['One vote per account and no paying to rank', 'A "Slop or Not" game built from the same submissions'],
    stack: 'Next.js 16 · TypeScript · Drizzle · Postgres · Auth.js',
    image: '/work/slop.jpg',
    alt: 'Ship or Slop home page with draggable app cards',
    bg: '#e9eaee',
    fg: '#111218',
    accent: '#b8361f',
  },
];

const Shot = ({ s }: { s: Study }) => {
  const href = s.live ?? s.source;
  const body = (
    <>
      <span className="flex items-center gap-2 bg-black/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full" style={{ background: s.accent }} />
        <span className="h-3 w-3 rounded-full bg-white/25" />
        <span className="h-3 w-3 rounded-full bg-white/25" />
        <span className="ml-3 truncate font-mono text-xs text-white/70">
          {s.live ? s.live.replace('https://', '') : s.source ? s.source.replace('https://', '') : s.name}
        </span>
      </span>
      <span className="relative block aspect-[40/23] w-full overflow-hidden">
        <Image src={s.image} alt={s.alt} fill sizes="(max-width: 1024px) 100vw, 760px" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      </span>
      {href && (
        <span className="absolute bottom-5 right-5 inline-flex translate-y-3 items-center gap-2 rounded-full bg-ink px-5 py-3 font-bold text-bone opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
          {s.live ? 'Open the app' : 'Open the code'} <ArrowUpRight size={18} aria-hidden />
        </span>
      )}
    </>
  );
  const cls = 'group relative block overflow-hidden rounded-2xl shadow-[0_50px_100px_rgba(0,0,0,0.55)]';
  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${s.name}`} className={cls}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
};

/**
 * The projects are a pinned stage, not a list you scroll past. Each one
 * bursts open as a circle over the last, its name streams by behind, and
 * its window swings into place and leans toward your mouse.
 */
const Work = () => {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const slides = gsap.utils.toArray<HTMLElement>('[data-slide]');
      const part = (i: number, name: string) => slides[i].querySelector(`[data-${name}]`);
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * (slides.length - 1) * 1.1}`,
          pin: true,
          scrub: 0.7,
          snap: { snapTo: 1 / (slides.length - 1), duration: { min: 0.2, max: 0.7 }, ease: 'power2.inOut' },
          invalidateOnRefresh: true,
          onUpdate: (self) => setActive(Math.round(self.progress * (slides.length - 1))),
        },
      });
      trigger.current = tl.scrollTrigger ?? null;
      tl.fromTo(part(0, 'ghost'), { xPercent: 0 }, { xPercent: -25, ease: 'none', duration: 1 }, 0);
      for (let i = 1; i < slides.length; i++) {
        const at = i - 1;
        tl.fromTo(slides[i], { clipPath: 'circle(0% at 82% 85%)' }, { clipPath: 'circle(160% at 82% 85%)', ease: 'power2.inOut', duration: 1 }, at)
          .fromTo(part(i, 'window'), { y: 260, rotateX: 40, rotateZ: -8, scale: 0.8 }, { y: 0, rotateX: 0, rotateZ: 0, scale: 1, ease: 'power3.out', duration: 0.9 }, at + 0.1)
          .fromTo(part(i, 'text'), { y: 90, opacity: 0 }, { y: 0, opacity: 1, ease: 'power2.out', duration: 0.6 }, at + 0.4)
          .fromTo(part(i, 'ghost'), { xPercent: 20 }, { xPercent: -15, ease: 'none', duration: 1 }, at)
          .to(part(i - 1, 'window'), { y: -160, scale: 0.85, rotateZ: 5, ease: 'power2.in', duration: 0.8 }, at);
      }

      const tilts = gsap.utils.toArray<HTMLElement>('[data-tilt]').map((el) => ({
        x: gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3' }),
        y: gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3' }),
      }));
      const move = (e: PointerEvent) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 16;
        const y = (e.clientY / window.innerHeight - 0.5) * -12;
        tilts.forEach((t) => {
          t.x(x);
          t.y(y);
        });
      };
      window.addEventListener('pointermove', move, { passive: true });
      return () => {
        window.removeEventListener('pointermove', move);
        trigger.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  const jump = (i: number) => {
    const t = trigger.current;
    if (!t) return;
    const y = t.start + ((t.end - t.start) * i) / (studies.length - 1);
    if (window.__lenis) window.__lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  return (
    <div ref={root}>
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 sm:px-8">
        <Headline>{'Selected work'}</Headline>
        <p className="mt-5 max-w-[52ch] text-xl text-paper-dim">Real apps I built. Open one and try it.</p>
      </div>

      <div ref={stage} className="relative lg:motion-safe:h-screen lg:motion-safe:overflow-hidden">
        {studies.map((s, i) => (
          <article
            key={s.name}
            data-slide
            className="relative flex flex-col justify-center overflow-hidden py-20 lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:py-0"
            style={{ background: s.bg, color: s.fg, zIndex: i + 1 }}
          >
            <p
              data-ghost
              aria-hidden
              className="display pointer-events-none absolute left-0 top-[8%] hidden !text-[22vw] opacity-[0.09] [text-wrap:nowrap] lg:block"
            >
              {s.name} {s.name}
            </p>

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-12 lg:gap-12">
              <div data-text className="lg:col-span-5">
                <h3 className="display !text-[clamp(3.25rem,7vw,6rem)]">{s.name}</h3>
                <p className="mt-3 text-2xl font-semibold" style={{ color: s.accent }}>
                  {s.line}
                </p>
                <p className="mt-5 max-w-[48ch] text-lg leading-relaxed">{s.body}</p>
                <ul className="mt-5 space-y-2 text-base">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2.5 h-1 w-3 shrink-0" style={{ background: s.accent }} />
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm opacity-80">{s.stack}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {s.live && (
                    <a
                      href={s.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-bold transition-transform hover:-translate-y-0.5"
                      style={{ background: s.fg, color: s.bg }}
                    >
                      Try it live <ArrowUpRight size={18} aria-hidden />
                    </a>
                  )}
                  {s.source && (
                    <a
                      href={s.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-current px-6 py-3 font-semibold transition-opacity hover:opacity-70"
                    >
                      Source on GitHub <ArrowUpRight size={18} aria-hidden />
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 lg:[perspective:1400px]">
                <div data-window className="[transform-style:preserve-3d]">
                  <div data-tilt>
                    <Shot s={s} />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}

        <nav aria-label="Projects" className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 gap-1 rounded-full bg-ink/90 p-1.5 lg:motion-safe:flex">
          {studies.map((s, i) => (
            <button
              key={s.name}
              type="button"
              onClick={() => jump(i)}
              aria-current={active === i ? 'true' : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === i ? 'bg-bone text-ink' : 'text-paper-dim hover:text-bone'
              }`}
            >
              {s.name}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Work;
