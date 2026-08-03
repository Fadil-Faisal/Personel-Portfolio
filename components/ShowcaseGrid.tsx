'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { projects, type Project, type ProjectCategory } from '@/content/projects';

type Filter = 'all' | ProjectCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'all' },
  { id: 'ml', label: 'ml' },
  { id: 'mobile', label: 'mobile' },
  { id: 'web', label: 'web' },
  { id: 'data', label: 'data' },
  { id: 'agent', label: 'agent' },
];

const FEATURED_PRIORITY = [
  'lhamalearns-dsa-tutor',
  'ai-finance-manager',
  'triageai',
  'student-performance-prediction',
  'student-mental-health-predictor',
];

function byFeaturedPriority(a: Project, b: Project): number {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  if (a.featured && b.featured) {
    return FEATURED_PRIORITY.indexOf(a.slug) - FEATURED_PRIORITY.indexOf(b.slug);
  }
  return projects.indexOf(a) - projects.indexOf(b);
}

const SORTED = [...projects].sort(byFeaturedPriority);
const FEATURED = SORTED.filter((p) => p.featured);
const ADDITIONAL = SORTED.filter((p) => !p.featured);

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const sizeClass = project.size === 'wide' ? 'sm:col-span-2' : '';

  return (
    <motion.article
      key={project.slug}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.12 } }}
      transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.05 }}
      className={`group relative flex min-h-[320px] flex-col border border-blueprint/40 bg-ink/30 p-6 transition-colors hover:border-blueprint ${sizeClass}`}
    >
      <header className="flex items-center justify-between gap-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-amber">
          {project.category}
        </span>
        {project.featured && (
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-slate">
            [featured]
          </span>
        )}
      </header>

      <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-paper">
        {project.title}
      </h3>

      <p className="mt-2 font-sans text-sm leading-relaxed text-slate">{project.oneLiner}</p>

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="border border-blueprint px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-slate"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-end border-t border-blueprint/30 pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link font-mono text-xs uppercase tracking-[0.2em] text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
          >
            <span className="relative">
              [ code ↗ ]
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover/link:scale-x-100" />
            </span>
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function ShowcaseGrid() {
  const [selected, setSelected] = useState<Filter>('all');
  const [showMore, setShowMore] = useState(false);

  const gridProjects =
    selected === 'all' ? FEATURED : SORTED.filter((p) => p.category === selected);
  const additionalProjects = selected === 'all' ? ADDITIONAL : [];

  return (
    <section id="showcase" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// showcase'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Selected work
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
            Featured projects, then more from the backlog.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="mb-10 mt-10 flex flex-wrap gap-x-8 gap-y-3"
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setSelected(filter.id)}
              aria-pressed={selected === filter.id}
              className={`border-b-2 pb-2 font-mono text-xs uppercase tracking-[0.25em] transition-colors focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none ${
                selected === filter.id
                  ? 'border-amber text-amber'
                  : 'border-transparent text-slate hover:text-paper'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
          className="grid grid-flow-dense grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {gridProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {selected === 'all' && additionalProjects.length > 0 && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowMore((value) => !value)}
              aria-expanded={showMore}
              className="font-mono text-xs uppercase tracking-[0.25em] text-slate transition-colors hover:text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
            >
              {showMore ? '[ − hide additional ]' : `[ + additional (${additionalProjects.length}) ]`}
            </button>
            <AnimatePresence initial={false}>
              {showMore && (
                <motion.div
                  key="additional"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="mt-6 grid grid-flow-dense grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                  {additionalProjects.map((project, index) => (
                    <ProjectCard key={project.slug} project={project} index={index} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
