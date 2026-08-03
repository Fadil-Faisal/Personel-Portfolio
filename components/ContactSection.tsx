'use client';

import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

interface Channel {
  label: string;
  href: string;
  value: string;
  external: boolean;
  download?: boolean;
}


const CHANNELS: Channel[] = [
  {
    label: 'email',
    href: 'mailto:',
    value: 'fadilfaisaldev@gmail.com',
    external: false,
  },
  {
    label: 'phone',
    href: 'tel:',
    value: 'Will be provided soon',
    external: false,
  },
  {
    label: 'github',
    href: 'https://github.com/Fadil-Faisal',
    value: 'github.com/Fadil-Faisal',
    external: true,
  },
  {
    label: 'linkedin',
    href: 'https://www.linkedin.com/in/fadilfaisal',
    value: 'linkedin.com/in/fadilfaisal',
    external: true,
  },
  {
    label: 'résumé',
    href: '/resume.pdf',
    value: 'fadil_faisal_resume.pdf',
    external: false,
    download: true,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// contact'}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
            Open a channel.
          </h2>
          <motion.span
            aria-hidden
            className="mt-5 block h-px w-24 origin-left bg-blueprint"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="mt-12 max-w-3xl divide-y divide-blueprint/30 border-y border-blueprint/30 font-mono"
        >
          {CHANNELS.map((channel) => (
            <li key={channel.label}>
              <a
                href={channel.href}
                {...(channel.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                download={channel.download ? 'Fadil_Faisal_Resume.pdf' : undefined}
                className="group flex items-center justify-between gap-4 py-5 focus-visible:ring-2 focus-visible:ring-amber focus-visible:outline-none"
              >
                <span className="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.25em] text-paper transition-colors group-hover:text-amber sm:text-base">
                  {channel.download && <Download size={14} aria-hidden />}
                  {channel.label}
                </span>
                <span className="truncate font-mono text-xs text-slate transition-colors group-hover:text-paper sm:text-sm">
                  {channel.value}
                </span>
              </a>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
