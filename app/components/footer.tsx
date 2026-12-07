'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { scrollToId } from './scrollToId';

/** Closing frame: the name set edge to edge, then the small print. */
const Footer: React.FC = () => (
  <footer className="overflow-hidden bg-ink px-5 pb-6 pt-16 text-bone sm:px-8">
    <svg
      viewBox="0 0 1000 150"
      role="img"
      aria-label="Amit Samant"
      className="block w-full"
    >
      <text
        x="500"
        y="138"
        textAnchor="middle"
        fontSize="170"
        textLength="996"
        lengthAdjust="spacingAndGlyphs"
        fill="currentColor"
        style={{ fontFamily: 'var(--font-display), sans-serif', fontWeight: 900, fontStretch: '62%' }}
      >
        AMIT SAMANT
      </text>
    </svg>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-bone/15 pt-5 text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
      <p>© {new Date().getFullYear()} Amit Samant · Dallas, Texas</p>
      <p className="hidden sm:block">Made with Next.js, GSAP and a lot of ink</p>
      <button
        type="button"
        onClick={() => scrollToId('home')}
        className="inline-flex items-center gap-2 uppercase text-bone transition-colors hover:text-signal"
      >
        Back to top <ArrowUp size={14} aria-hidden />
      </button>
    </div>
  </footer>
);

export default Footer;
