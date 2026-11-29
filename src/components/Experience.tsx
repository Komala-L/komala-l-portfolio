import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, CheckCircle2, FileCheck2, Github, ExternalLink } from 'lucide-react';
import { EXPERIENCE, EXPERIENCE_STATS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1]);

  return (
    <section id="experience" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-12"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
            04 / 07
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            My Experience
          </h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Verified internships with source repositories, offer letters, and completion certificates.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Scroll-Driven Glowing Vertical Timeline */}
          <div ref={timelineRef} className="relative space-y-6 lg:col-span-8">
            <div className="pointer-events-none absolute top-4 bottom-4 left-5 hidden w-[2px] bg-[var(--border-subtle)] sm:block" />
            <motion.div
              style={{ scaleY: beamScaleY, transformOrigin: 'top' }}
              className="pointer-events-none absolute top-4 bottom-4 left-5 hidden w-[2px] bg-gradient-to-b from-violet-400 via-purple-500 to-fuchsia-400 shadow-[0_0_12px_rgba(139,92,246,0.8)] sm:block"
            />

            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
                className="relative sm:pl-14"
              >
                <span className="absolute top-6 left-[13px] hidden h-4 w-4 items-center justify-center rounded-full border-2 border-violet-400 bg-[var(--bg-base)] shadow-[0_0_14px_rgba(139,92,246,0.85)] sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
                </span>

                <SpotlightCard
                  tiltStrength={6}
                  accentColor={idx === 0 ? '#8b5cf6' : '#38bdf8'}
                  showTopAccent
                  className="p-6"
                >
                  <div className="relative flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                    <div>
                      <div className="inline-flex items-center gap-2 text-violet-500">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
                          {item.affiliation}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-xl font-bold text-[var(--text-primary)]">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-violet-600 dark:text-violet-300">
                        {item.company}
                      </p>
                    </div>

                    <span className="self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
                      {item.period}
                    </span>
                  </div>

                  <ul className="relative mt-4 space-y-2.5">
                    {item.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-violet-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-700 dark:text-violet-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Verified Internship Proof & Code Actions */}
                  <div className="relative mt-4 flex flex-wrap items-center gap-2.5 pt-1">
                    <a
                      href={item.proofUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white transition-all hover:bg-violet-500 hover:shadow-violet-sm"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" />
                      Offer Letter &amp; Certificate
                      <ExternalLink className="h-3 w-3 opacity-80" />
                    </a>

                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-violet-500/50 hover:text-violet-500"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub Repo
                    </a>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Right Highlight Metrics Column with 3D Tilt */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="lg:col-span-4"
          >
            <SpotlightCard
              tiltStrength={7}
              showTopAccent
              className="flex h-full flex-col justify-between p-6"
            >
              <div className="relative">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-500">
                  Engineering Snapshot
                </span>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Verified milestones across production APIs, transactional databases, and technical internships.
                </p>
              </div>

              <div className="relative my-6 grid grid-cols-2 gap-3.5">
                {EXPERIENCE_STATS.map((stat) => (
                  <motion.div
                    key={stat.label}
                    whileHover={{ y: -4, scale: 1.03 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-center transition-colors hover:border-violet-500/45"
                  >
                    <div className="font-display text-2xl sm:text-3xl font-bold text-violet-gradient">
                      {stat.value}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[var(--text-secondary)]">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="relative rounded-xl border border-violet-500/25 bg-violet-500/10 p-3.5 font-mono text-[11px] text-violet-700 dark:text-violet-200">
                Documentation-first workflow · Conventional Commits · Verified Postman suites
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}