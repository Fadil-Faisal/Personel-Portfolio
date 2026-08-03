'use client';

import { motion } from 'framer-motion';

const ACHIEVEMENTS = [
  'IBM National Hackathon — Top 10 of 80 teams',
  'IBM Online Hackathon — Winner',
  'IEEE Co-Author — Cognitive Digital Twins for Smart Cities',
  'Co-Chair, Accessibility Vertical @ YUVA Young Indians',
];

export default function AchievementsStrip() {
  return (
    <section id="achievements" className="px-6 py-16 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate">
            {'// highlights'}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {ACHIEVEMENTS.map((item, index) => (
              <motion.span
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.08 }}
                className="border border-blueprint px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
