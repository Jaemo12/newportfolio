'use client';

import React, { useId, useState } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertTriangle, CheckCircle, ArrowUpRight } from 'lucide-react';
import { Headline } from '../components/headline';
import { Magnetic } from '../components/magnetic';

type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL = 'samantamitus@gmail.com';

const SOCIALS = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/amitsamant12' },
  { label: 'GitHub', href: 'https://github.com/Jaemo12' },
  { label: 'Instagram', href: 'https://instagram.com/_grim_jaw_' },
  { label: 'Twitter', href: 'https://twitter.com/AmitSamant7146' },
];

const Field = ({
  label,
  type = 'text',
  value,
  onChange,
  autoComplete,
  textarea,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  autoComplete?: string;
  textarea?: boolean;
}) => {
  const id = useId();
  const cls =
    'peer w-full border-0 border-b-2 border-ink/40 bg-transparent px-0 pb-3 pt-7 text-xl text-ink transition-colors placeholder:text-transparent focus:border-ink focus:outline-none focus:ring-0';
  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          value={value}
          required
          rows={3}
          placeholder={label}
          data-lenis-prevent
          onChange={(e) => onChange(e.target.value)}
          className={`${cls} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          required
          placeholder={label}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-0 top-1 text-sm font-bold uppercase tracking-[0.12em] text-ink/70 transition-all peer-placeholder-shown:top-7 peer-placeholder-shown:text-xl peer-placeholder-shown:font-medium peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-1 peer-focus:text-sm peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-[0.12em]"
      >
        {label}
      </label>
    </div>
  );
};

/** The finale: one orange field with a big hello, the form, and every way to reach me. */
const ContactMePage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message, website }),
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('error');
    }
  };

  return (
    <div className="bg-signal text-ink">
      <div className="mx-auto max-w-7xl px-6 py-28 sm:px-8 md:py-40">
        <Headline className="max-w-[12ch] !text-[clamp(3.5rem,11vw,9.5rem)] !leading-[0.88]">{"Let's make something."}</Headline>

        <Magnetic strength={0.15}>
          <a
            href={`mailto:${EMAIL}`}
            className="group mt-10 inline-flex items-center gap-3 text-[clamp(1.4rem,3.6vw,3rem)] font-bold tracking-tight"
          >
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_3px]">
              {EMAIL}
            </span>
            <ArrowUpRight className="h-[1em] w-[1em] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
          </a>
        </Magnetic>

        <div className="mt-20 grid gap-16 md:grid-cols-12">
          <form onSubmit={handleSubmit} className="space-y-8 md:col-span-7">
            <p className="text-lg font-semibold">Or leave a note here, about a role or a project.</p>
            <div className="grid gap-8 sm:grid-cols-2">
              <Field label="Your name" value={name} onChange={setName} autoComplete="name" />
              <Field label="Your email" type="email" value={email} onChange={setEmail} autoComplete="email" />
            </div>
            <Field label="What's on your mind?" value={message} onChange={setMessage} textarea />
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Website
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </label>
            </div>
            <Magnetic>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-5 text-lg font-bold text-bone transition-colors hover:bg-bone hover:text-ink disabled:cursor-wait disabled:opacity-70"
              >
                {status === 'sending' ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-bone/40 border-t-bone" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send size={19} aria-hidden /> Send message
                  </>
                )}
              </button>
            </Magnetic>
            <div role="status" aria-live="polite" className="min-h-[3rem] text-lg font-semibold">
              {status === 'success' && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2">
                  <CheckCircle size={22} className="mt-0.5 shrink-0" aria-hidden />
                  Message sent. Thanks for reaching out.
                </motion.p>
              )}
              {status === 'error' && (
                <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start gap-2">
                  <AlertTriangle size={22} className="mt-0.5 shrink-0" aria-hidden />
                  <span>
                    That didn&apos;t go through, and your message is still here. Try again, or write to{' '}
                    <a className="underline underline-offset-4" href={`mailto:${EMAIL}`}>
                      {EMAIL}
                    </a>
                    .
                  </span>
                </motion.p>
              )}
            </div>
          </form>

          <div className="space-y-10 md:col-span-4 md:col-start-9">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Elsewhere</h3>
              <ul className="mt-4 border-t-2 border-ink">
                {SOCIALS.map((s) => (
                  <li key={s.label} className="border-b border-ink/30">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-3.5 text-xl font-bold"
                    >
                      <span className="transition-transform duration-300 group-hover:translate-x-2">{s.label}</span>
                      <ArrowUpRight size={20} aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Freelance</h3>
              <p className="mt-3 text-lg leading-snug">
                Web and mobile apps, APIs, cloud setups, UI/UX, and commissioned drawings.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-[0.14em]">Based in</h3>
              <p className="mt-3 text-lg">Dallas, Texas · +1 (682) 600-5634</p>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-lg font-bold underline underline-offset-4">
                Resume (PDF) <ArrowUpRight size={18} aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMePage;
