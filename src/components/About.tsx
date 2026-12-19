import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Layers, Server } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

const PILLARS = [
  {
    icon: Server,
    title: 'Backend Architecture',
    desc: 'FastAPI & Node.js MVC + Service Layer APIs, Pydantic v2 & Zod validation, and HTTP-only JWT rotation.',
  },
  {
    icon: Code2,
    title: 'Applied & Agentic AI',
    desc: 'Gemini Live WebSockets, Groq fallback routing, PostgreSQL (pgvector) RAG, and automated LLM evals.',
  },
  {
    icon: Layers,
    title: 'Data & Real-Time',
    desc: 'MongoDB GeoJSON 2dsphere indexing, ACID multi-document sessions, Socket.IO chat, and Docker Compose.',
  },
];

export function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Section Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-10"
        >
          <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
            01 / 07
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            About Me
          </h2>
        </motion.div>

        {/* Left column sets the exact height; right portrait locks cleanly to it */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Narrative + Tightly Spaced Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="flex flex-col gap-6 lg:col-span-7"
          >
            <div className="space-y-4">
              {PROFILE.aboutParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[var(--text-secondary)]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3">
              {PILLARS.map(({ icon: Icon, title, desc }) => (
                <SpotlightCard key={title} className="p-4">
                  <div className="mb-2.5 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {desc}
                  </p>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>

          {/* Right Studio Portrait — Matches 2:3 Aspect Ratio Without Zooming */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="relative mx-auto flex w-full max-w-[340px] flex-col lg:col-span-5"
          >
            {/* Violet portal rim glow behind portrait */}
            <div className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-violet-600/35 via-purple-500/20 to-fuchsia-500/30 blur-2xl" />

            <div className="relative flex flex-1 flex-col overflow-hidden rounded-3xl border border-violet-500/35 bg-[var(--bg-elevated)] p-2 shadow-2xl">
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-2xl bg-[#11111a] lg:aspect-auto lg:flex-1">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Komala L — Full Stack Developer"
                    onError={() => setImgError(true)}
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="font-display text-4xl font-bold text-violet-400">KL</span>
                    <p className="mt-2 font-mono text-xs text-zinc-400">
                      Place your photo at public/portrait.jpg
                    </p>
                  </div>
                )}

                {/* Subtle bottom gradient blend */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3.5 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="truncate font-mono text-[10px] text-violet-200/90">
                      {PROFILE.subRole}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-white/15 bg-black/50 px-2 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
                    Bengaluru, IN
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section CTA */}
        <div className="mt-8">
          <button
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="group inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400 transition-colors hover:text-violet-500"
          >
            Inspect Engineering Projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}