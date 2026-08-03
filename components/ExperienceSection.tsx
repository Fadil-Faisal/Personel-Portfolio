'use client';

import { motion } from 'framer-motion';

interface ExperienceEntry {
  role: string;
  org: string;
  dates: string;
  bullets: string[];
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Co-Founder & Senior Full-Stack Developer',
    org: 'StudLearning',
    dates: 'Ongoing',
    bullets: [
      'Co-founded and lead full-stack engineering for an ed-tech platform (React.js, Node.js, Python, MySQL), in active development ahead of launch.',
      'Lead a 5-developer team through sprint planning, code review, and deployment.',
    ],
  },
  {
    role: 'Flutter Mobile App Developer',
    org: 'SleepPod, FJ Business Innovatives',
    // TODO: add start/end dates for the SleepPod role.
    dates: '',
    bullets: [
      'Developing a Flutter booking app on a Node.js/TypeScript backend with OTP authentication, JWT session management, and real-time slot-locking.',
    ],
  },
  {
    role: 'Software Development Intern',
    org: 'Tata Consultancy Services',
    dates: 'Nov 2025 – Feb 2026',
    bullets: [
      'Completed a 135-hour TCS Industry Project applying neural networks to forecast customer buying trends.',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// experience'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Experience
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
            Roles, one commit at a time.
          </p>
        </motion.div>

        <motion.ol
          className="relative mt-12 space-y-12 border-l border-blueprint/40 pl-8 sm:pl-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {EXPERIENCE.map((entry) => (
            <motion.li
              key={entry.role}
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
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="font-display text-lg text-paper sm:text-xl">{entry.role}</h3>
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate">
                  {entry.org}
                </span>
                {entry.dates && (
                  <span className="ml-auto font-mono text-xs uppercase tracking-[0.2em] text-slate">
                    {entry.dates}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-2">
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span aria-hidden className="font-mono text-slate">
                      -
                    </span>
                    <span className="max-w-2xl font-sans text-sm leading-relaxed text-paper">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
