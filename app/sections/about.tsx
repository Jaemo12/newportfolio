'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin } from '../components/brandIcons';
import { Headline } from '../components/headline';

const STATEMENT =
  'By day I write the automation that keeps thousands of 4G and 5G cells from buckling under load. By night I build the things I wish existed: a journal that reads like a tide, a beat maker, a shooter you can send to friends. And I draw, mostly faces, mostly in ink.';

const toolkit = [
  ['Python', 'async, pandas, Flask, SQLAlchemy'],
  ['Web', 'TypeScript, React, Next.js, Node.js, Spring Boot'],
  ['Cloud', 'AWS, Docker, Jenkins, Kafka, Vercel'],
  ['Data', 'PostgreSQL, MySQL, MongoDB, Firebase'],
  ['ML', 'scikit-learn, TensorFlow, PyTorch'],
  ['Telecom', '4G LTE and 5G NR, overload mitigation'],
];

const education = [
  ["Master's in Computer Science", 'Texas A&M University, Corpus Christi', '2022 – 2024'],
  ['B.Tech in Computer Science', 'DIT University, Dehradun', '2016 – 2020'],
];

/** Bone page: a statement that lights up word by word, then the facts. */
const AboutSection: React.FC = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const words = root.current!.querySelectorAll('[data-w]');
      gsap.fromTo(words, { opacity: 0.12 }, {
        opacity: 1,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: '[data-statement]', start: 'top 80%', end: 'bottom 50%', scrub: true },
      });
      gsap.from('[data-col]', {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '[data-cols]', start: 'top 85%' },
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="bg-bone text-ink">
      <div className="mx-auto max-w-7xl px-6 py-28 sm:px-8 md:py-40">
        <Headline className="max-w-5xl">{'Roots in the Himalayas. Building from Texas.'}</Headline>

        <p
          data-statement
          aria-label={STATEMENT}
          className="mt-16 max-w-6xl text-[clamp(1.75rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight md:mt-24"
        >
          {STATEMENT.split(' ').map((w, i) => (
            <span key={i} data-w aria-hidden>
              {w}{' '}
            </span>
          ))}
        </p>

        <div data-cols className="mt-24 grid gap-14 border-t-2 border-ink pt-12 md:mt-32 md:grid-cols-3 md:gap-10">
          <div data-col>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Me</h3>
            <p className="mt-5 max-w-[38ch] text-lg leading-relaxed">
              I&apos;m a developer with roots in the Himalayas and wings that have taken me across continents. Curiosity
              drives the code; the drawings keep me honest about detail.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="https://github.com/Jaemo12"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 font-semibold transition-colors hover:bg-ink hover:text-bone"
              >
                <Github size={17} aria-hidden /> GitHub
              </a>
              <a
                href="https://linkedin.com/in/amitsamant12"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 font-semibold transition-colors hover:bg-ink hover:text-bone"
              >
                <Linkedin size={17} aria-hidden /> LinkedIn
              </a>
            </div>
          </div>

          <div data-col>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Toolkit</h3>
            <dl className="mt-5 divide-y divide-ink/15">
              {toolkit.map(([k, v]) => (
                <div key={k} className="group flex gap-4 py-3">
                  <dt className="w-24 shrink-0 font-bold transition-colors group-hover:text-signal">{k}</dt>
                  <dd className="text-bone-dim">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-col>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Education</h3>
            <ul className="mt-5 space-y-6">
              {education.map(([t, w, y]) => (
                <li key={t}>
                  <p className="font-mono text-sm tabular-nums text-signal">{y}</p>
                  <p className="mt-1 text-xl font-bold leading-snug">{t}</p>
                  <p className="text-bone-dim">{w}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
