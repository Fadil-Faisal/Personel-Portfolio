'use client';

import { motion } from 'framer-motion';

interface Involvement {
  id: string;
  tag: string;
  title: string;
  role: string;
  detail: string;
  // TODO: fill in the specific roles, tenures, and initiatives for each involvement.
  note: string;
}

const INVOLVEMENTS: Involvement[] = [
  {
    id: 'ieee',
    tag: 'ieee',
    title: 'IEEE',
    role: 'Student involvement from college',
    detail: 'Professional and student involvement with IEEE from college.',
    note: '// TODO: add role & tenure details',
  },
  {
    id: 'young-indians',
    tag: 'young-indians',
    title: 'Young Indians',
    role: 'Accessibility Vertical · Co-Chair',
    detail: 'Co-chair of the Accessibility Vertical in the college Young Indians (Yi) chapter.',
    note: '// TODO: add tenure & initiative details',
  },
];

export default function InvolvementSection() {
  return (
    <section id="involvement" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// involvement'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Beyond the code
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
            College leadership and professional memberships.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {INVOLVEMENTS.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: index * 0.1 }}
              className="flex flex-col border border-blueprint/40 bg-ink/30 p-6 transition-colors hover:border-blueprint"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
                {item.tag}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-paper">
                {item.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-slate">
                {item.role}
              </p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-slate">{item.detail}</p>
              <p className="mt-auto pt-6 font-mono text-[10px] tracking-[0.2em] text-slate">
                {item.note}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
