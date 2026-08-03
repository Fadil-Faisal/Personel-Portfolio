'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';
import { projects } from '@/content/projects';

const TICKER_ITEMS = Array.from(new Set(projects.flatMap((p) => [p.category, ...p.stack])));

export default function HeroSection() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
  };

  const item = reduce
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
      };

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 lg:px-12">
      <div aria-hidden className="grid-drift pointer-events-none absolute inset-0" />

      <div className="relative mx-auto w-full max-w-5xl">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          <motion.p
            variants={item}
            className="font-mono text-xs uppercase tracking-[0.3em] text-slate"
          >
            Marhaban! I’m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-8 font-display text-6xl font-semibold leading-[1.02] tracking-tight text-paper sm:text-8xl"
          >
            Fadil{' '}
            <span className="bg-gradient-to-r from-paper via-paper to-slate bg-clip-text text-transparent">
              Faisal
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 font-mono text-sm uppercase tracking-[0.25em] text-slate"
          >
            {'// full-stack · ml · mobile · web · data · agent'}
            <span className="cursor-blink ml-2 text-amber" aria-hidden>
              ▊
            </span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-8 max-w-xl font-sans text-base leading-relaxed text-slate"
          >
            I build machine-learning models, mobile apps, and{' '}
            <span className="text-amber">agentic</span> systems end to end — from dataset to
            deployment.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 font-mono text-sm"
          >
            <a
              href="#showcase"
              className="group relative text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
            >
              [ showcase → ]
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
            </a>
            <a
              href="#contact"
              className="group relative text-slate hover:text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
            >
              [ contact → ]
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
            </a>
            <a
              href="/resume.pdf"
              download="Fadil_Faisal_Resume.pdf"
              className="group relative flex items-center gap-2 text-slate hover:text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
            >
              <Download size={14} aria-hidden />
              résumé
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="ticker relative mt-24 border-t border-blueprint/30 py-4">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="mx-4 flex items-center gap-8 font-mono text-xs uppercase tracking-[0.3em] text-slate"
            >
              {item}
              <span aria-hidden className="text-blueprint">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
