'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { scrollToId } from '../components/scrollToId';

const LINKS = [
  { label: 'Experience', id: 'experience', img: '/art/artwork2.jpg' },
  { label: 'Projects', id: 'work', img: '/work/journai.jpg' },
  { label: 'Art', id: 'art', img: '/art/gallery/n002.jpg' },
  { label: 'About', id: 'about', img: '/art/gallery/n030.webp' },
  { label: 'Contact', id: 'contact', img: '/art/gallery/n022.webp' },
];

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/amitsamant12' },
  { label: 'GitHub', href: 'https://github.com/Jaemo12' },
  { label: 'Instagram', href: 'https://instagram.com/_grim_jaw_' },
];

/** Live Dallas clock. Rendered after mount so server and client agree. */
const useDallasTime = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: 'numeric', minute: '2-digit' });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
};

/**
 * A frame, not a bar: small labels pinned to the top corners that stay
 * legible over any colour (difference blend). "Menu" opens a full-screen
 * index with large links, each previewing a piece of my work.
 */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState('');
  const [preview, setPreview] = useState(0);
  const lastY = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef(true);
  const time = useDallasTime();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 160 && y > lastY.current + 6) setHidden(true);
      else if (y < lastY.current - 6 || y < 160) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ['home', ...LINKS.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // open / close choreography
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    if (first.current) {
      first.current = false;
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const d = (s: number) => (reduce ? 0 : s);
    const q = gsap.utils.selector(el);
    if (open) {
      window.__lenis?.stop();
      gsap.set(el, { visibility: 'visible' });
      const tl = gsap.timeline();
      tl.fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: d(0.75), ease: 'expo.inOut' })
        .fromTo(q('[data-line]'), { yPercent: 110 }, { yPercent: 0, stagger: 0.06, duration: d(0.8), ease: 'expo.out' }, d(0.35))
        .fromTo(q('[data-fade]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: 0.05, duration: d(0.6) }, d(0.55));
      (q('a')[0] as HTMLElement | undefined)?.focus({ preventScroll: true });
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
      window.addEventListener('keydown', onKey);
      return () => {
        tl.kill();
        window.removeEventListener('keydown', onKey);
      };
    }
    window.__lenis?.start();
    gsap.to(el, {
      clipPath: 'inset(0 0 100% 0)',
      duration: d(0.6),
      ease: 'expo.inOut',
      onComplete: () => void gsap.set(el, { visibility: 'hidden' }),
    });
  }, [open]);

  const go = (id: string) => {
    const wasOpen = open;
    setOpen(false);
    if (wasOpen) toggle.current?.focus({ preventScroll: true });
    setTimeout(() => scrollToId(id), wasOpen ? 380 : 0);
  };

  const current = LINKS.find((l) => l.id === active);
  const activeIndex = Math.max(0, LINKS.findIndex((l) => l.id === active));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[90] text-white mix-blend-difference transition-transform duration-500 ease-out ${
          hidden && !open ? '-translate-y-full' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-6 px-5 py-4 sm:px-8 sm:py-5">
          <div className="flex items-baseline gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                go('home');
              }}
              className="whitespace-nowrap font-script text-[1.75rem] leading-none sm:text-3xl"
            >
              Amit Samant
            </a>
            <span className="hidden text-xs font-semibold uppercase tracking-[0.14em] opacity-70 md:inline">
              {current ? `/ ${current.label}` : '/ Software developer & artist'}
            </span>
          </div>

          <div className="flex items-center gap-6 text-xs font-semibold uppercase tracking-[0.14em]">
            <span className="hidden tabular-nums opacity-70 sm:inline">{time && `Dallas ${time}`}</span>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                go('contact');
              }}
              className="hidden underline decoration-1 underline-offset-[6px] hover:decoration-2 md:inline"
            >
              Let&apos;s talk
            </a>
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => {
                if (!open) setPreview(activeIndex);
                setOpen((v) => !v);
              }}
              className="group flex items-center gap-3 py-2 uppercase"
            >
              <span>{open ? 'Close' : 'Menu'}</span>
              <span aria-hidden className="relative block h-3 w-7">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-500 ${
                    open ? 'translate-y-[5px] rotate-45' : 'group-hover:translate-x-1'
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full bg-current transition-transform duration-500 ${
                    open ? '-translate-y-[5px] -rotate-45' : 'group-hover:-translate-x-1'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-lenis-prevent
        className="invisible fixed inset-0 z-[88] overflow-y-auto bg-ink text-bone"
        style={{ clipPath: 'inset(0 0 100% 0)' }}
      >
        <div className="mx-auto grid min-h-full max-w-7xl content-center gap-10 px-6 pb-10 pt-28 sm:px-8 lg:grid-cols-12 lg:items-center">
          <nav aria-label="Primary" className="lg:col-span-7">
            <ul onMouseLeave={() => setPreview(activeIndex)}>
              {LINKS.map((l, i) => (
                <li key={l.id} className="overflow-hidden">
                  <a
                    data-line
                    href={`#${l.id}`}
                    onMouseEnter={() => setPreview(i)}
                    onFocus={() => setPreview(i)}
                    onClick={(e) => {
                      e.preventDefault();
                      go(l.id);
                    }}
                    className={`display group flex items-center gap-5 py-1 !text-[clamp(3.25rem,9vw,7rem)] !leading-[0.95] transition-colors duration-300 ${
                      preview === i ? 'text-bone' : 'text-bone/30'
                    }`}
                  >
                    <span className="transition-transform duration-500 ease-out group-hover:translate-x-4">{l.label}</span>
                    {active === l.id && <span aria-hidden className="h-3 w-3 shrink-0 rounded-full bg-signal" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-fade
            className="relative hidden aspect-[4/5] w-full max-w-md justify-self-end overflow-hidden rounded-sm lg:col-span-5 lg:block"
          >
            {LINKS.map((l, i) => (
              <Image
                key={l.id}
                src={l.img}
                alt=""
                fill
                sizes="30vw"
                className={`object-cover transition-all duration-700 ease-out ${
                  preview === i ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
                }`}
              />
            ))}
          </div>

          <div className="grid gap-8 border-t border-bone/15 pt-8 text-sm sm:grid-cols-3 lg:col-span-12">
            <div data-fade>
              <p className="uppercase tracking-[0.14em] text-paper-dim">Write</p>
              <a href="mailto:samantamitus@gmail.com" className="mt-2 inline-block text-lg font-semibold hover:text-signal">
                samantamitus@gmail.com
              </a>
            </div>
            <div data-fade>
              <p className="uppercase tracking-[0.14em] text-paper-dim">Elsewhere</p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-lg font-semibold">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-signal">
                      {s.label} <ArrowUpRight size={15} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div data-fade>
              <p className="uppercase tracking-[0.14em] text-paper-dim">Resume</p>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-lg font-semibold hover:text-signal"
              >
                Download PDF <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
