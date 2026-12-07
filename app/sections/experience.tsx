'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Headline } from '../components/headline';
import { CellGrid } from '../components/cellGrid';

interface Stat {
  value: number;
  prefix?: string;
  suffix: string;
  decimals?: number;
  label: string;
}

const jobs: { company: string; role: string; period: string; stats: Stat[]; points: string[]; grid?: boolean; art: string; at: string }[] = [
  {
    company: 'AT&T',
    art: '/art/artwork2.jpg',
    at: '50% 45%',
    role: 'Software Developer',
    period: '06/2025 – Present · Dallas, Texas',
    grid: true,
    stats: [
      { value: 10000, suffix: '+', label: '4G and 5G cells monitored' },
      { value: 30, prefix: '~', suffix: '%', label: 'faster to mitigate' },
      { value: 100, suffix: 'K+', label: 'launch requests a month' },
    ],
    points: [
      'Built automation that flags congested cells before customers feel it',
      'Developed mitigation workflows that rebalance traffic, then revert automatically with a full audit trail',
      'Led the carrier-insertion automation move to a cloud-native service, for about 40% faster launches',
    ],
  },
  {
    company: 'TIMIO',
    art: '/art/artwork3.jpg',
    at: '50% 35%',
    role: 'Software Developer, startup',
    period: '05/2024 – 05/2025 · Dallas, Texas',
    stats: [
      { value: 99.95, suffix: '%', decimals: 2, label: 'service uptime on AWS' },
      { value: 20, suffix: '%', label: 'lower retrieval latency' },
      { value: 25, suffix: '%', label: 'more user engagement' },
    ],
    points: [
      'Built an AI Chrome extension that analyses news articles in real time with summaries and sentiment',
      'Designed the AWS backend on EC2, S3 and RDS',
      'Added interactive 3D visualisations of news trends with WebGL and Three.js',
    ],
  },
  {
    company: 'Cognizant',
    art: '/art/artwork2.jpg',
    at: '80% 55%',
    role: 'Software Developer',
    period: '07/2020 – 05/2022 · Coimbatore, India',
    stats: [
      { value: 10, suffix: 'M+', label: 'records processed a month' },
      { value: 40, suffix: '%', label: 'shorter deployments' },
      { value: 26, suffix: '%', label: 'lower API latency' },
    ],
    points: [
      'Built full-stack telecom applications with Flask, React, Angular and Java Spring Boot',
      'Wrote pandas pipelines that cut manual reporting by 30%',
      'Automated build, test and deploy with Docker and Python',
    ],
  },
];

const format = (s: Stat, v: number) =>
  `${s.prefix ?? ''}${v.toLocaleString('en-US', { minimumFractionDigits: s.decimals ?? 0, maximumFractionDigits: s.decimals ?? 0 })}${s.suffix}`;

const Experience = () => {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-job]').forEach((job) => {
        // the company name floods with colour as you reach it
        gsap.fromTo(
          job.querySelector('[data-fill]'),
          { clipPath: 'inset(0 100% 0 0)' },
          { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: job, start: 'top 80%', end: 'top 25%', scrub: true } }
        );
        job.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
          const stat: Stat = JSON.parse(el.dataset.count!);
          const n = { v: 0 };
          gsap.to(n, {
            v: stat.value,
            duration: 1.8,
            ease: 'power3.out',
            onUpdate: () => void (el.textContent = format(stat, n.v)),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root} className="mx-auto max-w-7xl px-6 py-24 sm:px-8 md:py-36">
      <Headline>{"Where I've worked"}</Headline>

      {jobs.map((j) => (
        <article key={j.company} data-job className="mt-24 border-t border-bone/20 pt-10 md:mt-36">
          <h3
            aria-label={j.company}
            className="display relative !text-[clamp(4.5rem,20vw,17rem)] !leading-[0.86]"
          >
            <span aria-hidden className="block text-transparent [-webkit-text-stroke:1.5px_rgba(241,238,230,0.4)]">
              {j.company}
            </span>
            <span
              aria-hidden
              data-fill
              className="absolute inset-0 bg-cover bg-clip-text text-transparent saturate-150"
              style={{ backgroundImage: `url(${j.art})`, backgroundPosition: j.at }}
            >
              {j.company}
            </span>
          </h3>
          <p className="mt-5 text-xl font-semibold">
            {j.role} <span className="font-normal text-paper-dim">· {j.period}</span>
          </p>

          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {j.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse border-l border-bone/20 pl-5">
                <dt className="mt-2 text-base text-paper-dim">{s.label}</dt>
                <dd data-count={JSON.stringify(s)} className="display !text-[clamp(3rem,7vw,6rem)] tabular-nums">
                  {format(s, s.value)}
                </dd>
              </div>
            ))}
          </dl>

          <div className={`mt-14 grid items-center gap-12 ${j.grid ? 'lg:grid-cols-2' : ''}`}>
            <ul className="max-w-[62ch] space-y-5 text-xl leading-snug">
              {j.points.map((p) => (
                <li key={p} className="flex gap-4">
                  <span aria-hidden className="mt-3 h-1 w-5 shrink-0 bg-signal" />
                  {p}
                </li>
              ))}
            </ul>
            {j.grid && <CellGrid />}
          </div>
        </article>
      ))}
    </div>
  );
};

export default Experience;
