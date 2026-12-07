'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Two tickers running against each other. Scrolling makes them rush and
 * lean; they ease back when you stop.
 */
export const Marquee = ({ items }: { items: string[] }) => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const rows = gsap.utils.toArray<HTMLElement>('[data-row]');
      const loops = rows.map((row, i) =>
        gsap.fromTo(row, { xPercent: i ? -50 : 0 }, { xPercent: i ? 0 : -50, duration: 28, ease: 'none', repeat: -1 })
      );
      const skew = gsap.quickTo(rows, 'skewX', { duration: 0.5, ease: 'power3' });
      let settle: gsap.core.Tween | undefined;
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity();
          loops.forEach((l) => l.timeScale(1 + Math.min(Math.abs(v) / 250, 7)));
          skew(gsap.utils.clamp(-14, 14, v / -140));
          settle?.kill();
          settle = gsap.delayedCall(0.15, () => {
            loops.forEach((l) => gsap.to(l, { timeScale: 1, duration: 0.8 }));
            skew(0);
          });
        },
      });
    });
    return () => mm.revert();
  }, []);

  const row = (outline: boolean) => (
    <div data-row className="flex w-max">
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden className="flex shrink-0 items-center">
          {[...items, ...items].map((t, i) => (
            <li key={i} className="flex items-center">
              <span
                className={`display whitespace-nowrap px-6 !text-[clamp(3rem,10vw,8rem)] !leading-[1.05] ${
                  outline ? 'text-transparent [-webkit-text-stroke:1.5px_#f1eee6]' : 'text-bone'
                }`}
              >
                {t}
              </span>
              <span className="h-4 w-4 shrink-0 rounded-full bg-signal" />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );

  return (
    <div ref={root} className="overflow-hidden border-y border-bone/15 bg-ink py-8" role="img" aria-label={items.join(', ')}>
      <div className="-rotate-2 scale-105">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
};
