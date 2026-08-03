'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Download } from 'lucide-react';

const LINKS = [
  { href: '#about', label: 'about' },
  { href: '#experience', label: 'experience' },
  { href: '#showcase', label: 'showcase' },
  { href: '#contact', label: 'contact' },
];

export default function SiteHeader() {
  const reduce = useReducedMotion();

  return (
    <motion.header
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b border-blueprint/30 bg-ink/85 backdrop-blur-sm"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4 lg:px-12">
        <a
          href="#top"
          className="group relative font-mono text-sm uppercase tracking-[0.25em] text-paper hover:text-amber focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
        >
          Fadil Faisal
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
        </a>
        <ul className="hidden items-center gap-6 sm:flex lg:gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-mono text-xs uppercase tracking-[0.25em] text-slate transition-colors hover:text-paper focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="/resume.pdf"
          download="Fadil_Faisal_Resume.pdf"
          className="group relative flex shrink-0 items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-paper hover:text-amber focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
        >
          <Download size={12} aria-hidden />
          résumé
          <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-amber transition-transform duration-300 group-hover:scale-x-100" />
        </a>
      </nav>
    </motion.header>
  );
}