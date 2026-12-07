'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, FileText } from 'lucide-react';
import { Magnetic } from '../components/magnetic';
import { Particles } from '../components/particles';
import { scrollToId } from '../components/scrollToId';

const NAME_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font-display), sans-serif',
  fontWeight: 900,
  fontStretch: '62%',
};

/** The name, used both as the hole in the curtain and as its outline. */
const Name = (props: React.SVGProps<SVGTextElement>) => (
  <>
    <text x="500" y="285" textAnchor="middle" fontSize="340" textLength="960" lengthAdjust="spacingAndGlyphs" style={NAME_STYLE} {...props}>
      AMIT
    </text>
    <text x="500" y="555" textAnchor="middle" fontSize="300" textLength="960" lengthAdjust="spacingAndGlyphs" style={NAME_STYLE} {...props}>
      SAMANT
    </text>
  </>
);

/**
 * One pinned shot. The screen is a dark curtain with the name cut out of it,
 * so my painting shows through the letters. Scrolling dives through the
 * letters until the painting fills the screen.
 */
const Hero = () => {
  const root = useRef<HTMLDivElement>(null);
  const hole = useRef<SVGGElement>(null);
  const edge = useRef<SVGGElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(root);
      const zoom = { s: 1 };
      const apply = () => {
        const t = `translate(500 430) scale(${zoom.s}) translate(-500 -430)`;
        hole.current?.setAttribute('transform', t);
        edge.current?.setAttribute('transform', t);
      };

      // opening: the letters settle and the neon strikes
      gsap.from(q('[data-curtain]'), { opacity: 0, duration: 0.5 });
      gsap.fromTo(q('[data-art]'), { scale: 1.45 }, { scale: 1.12, duration: 2.4, ease: 'expo.out' });
      gsap.from(q('[data-intro]'), { y: 30, opacity: 0, stagger: 0.09, duration: 0.9, delay: 0.35, ease: 'power3.out' });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      });
      tl.to(q('[data-chrome]'), { opacity: 0, y: -40, duration: 0.18 }, 0)
        .to(zoom, { s: 38, duration: 0.62, ease: 'power3.in', onUpdate: apply }, 0)
        .to(q('[data-curtain]'), { autoAlpha: 0, duration: 0.14 }, 0.48)
        .to(q('[data-art-wrap]'), { scale: 0.92, duration: 0.5 }, 0.3)
        .to(q('[data-shade]'), { opacity: 1, duration: 0.2 }, 0.55)
        .fromTo(q('[data-line]'), { yPercent: 110 }, { yPercent: 0, stagger: 0.07, duration: 0.2, ease: 'power2.out' }, 0.62)
        .to({}, { duration: 0.1 });

      // the painting drifts against the cursor
      const x = gsap.quickTo(q('[data-art]'), 'x', { duration: 1.1, ease: 'power3' });
      const y = gsap.quickTo(q('[data-art]'), 'y', { duration: 1.1, ease: 'power3' });
      const move = (e: PointerEvent) => {
        x((e.clientX / window.innerWidth - 0.5) * -60);
        y((e.clientY / window.innerHeight - 0.5) * -40);
      };
      window.addEventListener('pointermove', move, { passive: true });
      return () => window.removeEventListener('pointermove', move);
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="relative h-[100svh] motion-safe:h-[300vh]">
      <h1 className="sr-only">Amit Samant, software developer and artist</h1>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div data-art-wrap className="absolute inset-0">
          <div data-art className="absolute inset-0 scale-110">
            <Image src="/art/artwork2.jpg" alt="Painting of an eye by Amit Samant" fill priority sizes="100vw" className="object-cover saturate-150" />
          </div>
        </div>

        <svg data-curtain aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 -105 1000 855" preserveAspectRatio="xMidYMid meet" overflow="visible">
          <defs>
            <mask id="name-hole" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="9000" height="9000">
              <rect x="-4000" y="-4000" width="9000" height="9000" fill="#fff" />
              <g ref={hole}>
                <Name fill="#000" />
              </g>
            </mask>
          </defs>
          <rect x="-4000" y="-4000" width="9000" height="9000" fill="#0b0b0d" mask="url(#name-hole)" />
          <g ref={edge}>
            <Name fill="none" stroke="#f1eee6" strokeOpacity="0.35" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        <Particles />

        {/* The opening frame's text */}
        <div data-chrome className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-6 pb-5 pt-[5.5rem] text-center">
          <p
            data-intro
            className="-rotate-3 font-script text-4xl text-bone [animation:signFlicker_4s_ease-in-out_2s_infinite] [text-shadow:0_0_6px_#fff,0_0_20px_#ff8c00,0_0_44px_#ff4d1a] sm:text-5xl"
          >
            Code, sleep, repeat
          </p>
          <div className="flex flex-col items-center gap-5">
            <p data-intro className="max-w-xl text-lg text-bone [text-shadow:0_2px_14px_rgba(0,0,0,0.9)] sm:text-xl">
              Software Developer at AT&amp;T, Dallas. I build network automation by day, and apps, games and art by night.
            </p>
            <div data-intro className="pointer-events-auto flex flex-wrap justify-center gap-3">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => scrollToId('experience')}
                  className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3.5 text-lg font-bold text-ink transition-colors hover:bg-bone"
                >
                  See what I do <ArrowDown size={18} aria-hidden />
                </button>
              </Magnetic>
              <Magnetic>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-bone px-6 py-3.5 text-lg font-medium text-bone transition-colors hover:bg-bone hover:text-ink"
                >
                  <FileText size={18} aria-hidden /> Resume
                </a>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* The line waiting at the other side of the letters */}
        <div data-shade className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent opacity-0" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-16 sm:px-12">
          {['Software by day.', 'Colour by night.'].map((line, i) => (
            <p key={line} className="overflow-hidden pb-1 motion-reduce:hidden">
              <span
                data-line
                className={`display block !text-[clamp(3rem,11vw,10rem)] ${i ? 'text-signal' : 'text-bone'}`}
              >
                {line}
              </span>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
