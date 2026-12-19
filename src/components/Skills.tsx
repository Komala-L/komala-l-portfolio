import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

const CATEGORIES: Array<'All' | SkillItem['category']> = [
  'All',
  'AI / LLM',
  'Frontend',
  'Backend',
  'Databases',
  'Languages',
  'Tools & Cloud',
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<'All' | SkillItem['category']>('All');

  const filtered =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
              03 / 07
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              My Skills
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Core languages, backend frameworks, databases, and cloud tooling I ship production code with.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-violet-sm'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-500/40 hover:text-[var(--text-primary)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3D Interactive Skill Tiles */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.22 }}
              >
                <SpotlightCard
                  tiltStrength={14}
                  accentColor={skill.accent}
                  className="group flex items-center gap-3.5 p-4"
                >
                  <div
                    style={{
                      backgroundColor: `${skill.accent}18`,
                      borderColor: `${skill.accent}45`,
                      color: skill.accent,
                    }}
                    className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all duration-200 group-hover:scale-110 group-hover:shadow-md"
                  >
                    {skill.short}
                  </div>
                  <div className="relative min-w-0">
                    <p className="truncate font-display text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-violet-500 dark:group-hover:text-violet-300">
                      {skill.name}
                    </p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)]">
                      {skill.category}
                    </p>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CS Fundamentals Strip */}
        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5">
          <span className="mr-2 font-mono text-xs font-semibold uppercase tracking-wider text-violet-500">
            CS Fundamentals:
          </span>
          {[
            'Data Structures & Algorithms (C++)',
            'OOP',
            'DBMS',
            'Operating Systems',
            'Computer Networks',
            'MVC & Service Layer',
          ].map((item) => (
            <span
              key={item}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-violet-500/40 hover:text-[var(--text-primary)]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}