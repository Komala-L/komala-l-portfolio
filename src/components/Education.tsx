import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Education() {
  return (
    <section id="education" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
            05 / 07
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Education
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Academic foundation across Computer Applications, Pre-University Science (PCMC), and Secondary School.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="h-full"
            >
              <SpotlightCard
                tiltStrength={11}
                accentColor={edu.accent}
                showTopAccent
                className="group relative flex h-full flex-col p-6"
              >
                <div className="relative mb-5 flex items-center justify-between gap-2">
                  <div
                    style={{
                      backgroundColor: `${edu.accent}1c`,
                      color: edu.accent,
                      borderColor: `${edu.accent}40`,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-110"
                  >
                    {idx === 0 ? (
                      <GraduationCap className="h-5 w-5" />
                    ) : (
                      <BookOpen className="h-4 w-4" />
                    )}
                  </div>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="relative font-display text-lg font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-violet-500 dark:group-hover:text-violet-300">
                  {edu.degree}
                </h3>
                <p className="relative mt-1.5 text-sm font-semibold text-violet-600 dark:text-violet-300">
                  {edu.institution}
                </p>

                <div className="relative mt-1.5 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3 text-violet-500" />
                  <span>{edu.location}</span>
                </div>

                <p className="relative mt-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {edu.focus}
                </p>

                {/* Animated Academic Score Bar */}
                <div className="relative mt-auto pt-6">
                  <div className="rounded-xl border border-violet-500/25 bg-violet-500/10 p-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
                        {edu.scoreLabel}
                      </span>
                      <span className="font-display text-base font-bold text-violet-600 dark:text-violet-300">
                        {edu.scoreValue}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-black/15 dark:bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${edu.scorePercent}%` }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.9, delay: 0.2 + idx * 0.1, ease: EASE }}
                        style={{
                          background: `linear-gradient(90deg, ${edu.accent}, #a855f7)`,
                        }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}