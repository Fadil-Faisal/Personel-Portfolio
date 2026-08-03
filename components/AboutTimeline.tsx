'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

interface TimelineEntry {
  year: string;
  headline: string;
  detail: string;
}

const ENTRIES: TimelineEntry[] = [
  {
    year: '2023',
    headline: 'Undergraduate — BCA',
    detail: 'Started BCA (Computer Applications) at Yenepoya University.',
  },
  {
    year: '2024',
    headline: 'TCS Internship',
    detail: 'Built neural networks for customer behavior prediction.',
  },
  {
    year: '2025',
    headline: 'Co-founder',
    detail: 'Co-founded StudLearning.',
  },
  {
    year: '2026',
    headline: 'Shipping + Graduating',
    detail:
      'Backend developer on SleepPod (booking platform) · graduated at 2026 with an CGPA OF 9.32.',
  },
];

function TimelineRow({ entry }: { entry: TimelineEntry }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.li
      className="relative"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: 'easeOut' },
        },
      }}
    >
      <span
        aria-hidden
        className="absolute -left-9 top-1.5 h-2 w-2 rotate-45 bg-amber sm:-left-11"
      />
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="group block w-full text-left focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
      >
        <div className="flex items-baseline gap-4">
          <span className="shrink-0 font-mono text-sm text-amber">[ {entry.year} ]</span>
          <span className="font-display text-lg text-paper sm:text-xl">{entry.headline}</span>
          <span className="ml-auto shrink-0 font-mono text-xs text-blueprint transition-colors group-hover:text-amber">
            {open ? '[ − ]' : '[ + ]'}
          </span>
        </div>
        <div
          className={`mt-2 grid transition-all duration-300 ease-out ${
            open
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100'
          }`}
        >
          <div className="overflow-hidden">
            <p className="max-w-2xl font-sans text-sm leading-relaxed text-slate">
              {entry.detail}
            </p>
          </div>
        </div>
      </button>
    </motion.li>
  );
}

export default function AboutTimeline() {
  return (
    <section id="about" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// about'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Commit log
          </h2>
          <motion.span
            aria-hidden
            className="mt-5 block h-px w-24 origin-left bg-blueprint"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-slate">
            The trajectory, one commit at a time. Select an entry to expand it.
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-slate">
          <span aria-hidden className="h-2 w-2 rotate-45 bg-amber" />
          head — 2026
        </div>

        <motion.ol
          className="relative mt-2 space-y-12 border-l border-blueprint/40 pl-8 sm:pl-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {ENTRIES.map((entry) => (
            <TimelineRow key={entry.year} entry={entry} />
          ))}
        </motion.ol>

        <div className="mt-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-slate">
          <span aria-hidden className="h-px w-6 bg-blueprint" />
          origin/2023
        </div>
      </div>
    </section>
  );
}
