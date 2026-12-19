import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

function ProjectPreview({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'archlive') {
    const wave = [32, 64, 45, 88, 72, 95, 58, 82, 40, 68, 52, 76];
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-indigo-500/25 bg-[#090912] p-3.5">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.16),transparent_65%)]" />
        <div className="relative flex items-center justify-between font-mono text-[10px]">
          <span className="text-zinc-400">ARCHLIVE AI · STUDIO</span>
          <span className="flex items-center gap-1.5 rounded border border-cyan-500/35 bg-cyan-500/15 px-2 py-0.5 text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            GEMINI LIVE · GROQ
          </span>
        </div>

        <div className="relative my-auto flex items-center justify-between gap-2 px-1">
          <div className="flex h-12 items-end gap-1">
            {wave.map((h, i) => (
              <motion.span
                key={i}
                animate={{ scaleY: [0.55, 1, 0.65] }}
                transition={{
                  duration: 1.4 + (i % 3) * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.05,
                }}
                style={{ height: `${h}%`, transformOrigin: 'bottom' }}
                className="w-1 rounded-full bg-gradient-to-t from-indigo-500 via-violet-400 to-cyan-300"
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {[
              { label: 'FastAPI', color: 'border-indigo-500/40 text-indigo-300' },
              { label: 'pgvector', color: 'border-cyan-500/40 text-cyan-300' },
              { label: 'Chaos Sim', color: 'border-amber-500/40 text-amber-300' },
              { label: 'Auto-Heal', color: 'border-emerald-500/40 text-emerald-300' },
            ].map((node) => (
              <span
                key={node.label}
                className={`rounded-md border bg-white/[0.03] px-2 py-1 text-center font-mono text-[9px] font-semibold ${node.color}`}
              >
                {node.label}
              </span>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>WebSocket Voice → Canvas</span>
          <span className="text-emerald-400">138 Pytest Pass</span>
        </div>
      </div>
    );
  }
  if (type === 'geojson') {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-violet-500/20 bg-[#090912]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.22),transparent_70%)]" />
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-violet-500/25" />
          <span className="absolute inset-5 rounded-full border border-violet-400/35" />
          <span className="absolute inset-10 rounded-full border border-violet-300/50 animate-ping [animation-duration:3s]" />
          <span className="h-3 w-3 rounded-full bg-violet-400 shadow-[0_0_16px_#a78bfa]" />
          <span className="absolute top-2 right-4 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          <span className="absolute bottom-4 left-2 h-2.5 w-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_10px_#e879f9]" />
          <span className="absolute top-12 left-0 h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <div className="absolute bottom-2.5 left-3 rounded-md border border-white/10 bg-black/60 px-2 py-0.5 font-mono text-[10px] text-violet-300 backdrop-blur-md">
          $nearSphere · 2dsphere
        </div>
        <div className="absolute top-2.5 right-3 flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Socket.IO Live
        </div>
      </div>
    );
  }

  if (type === 'ledger') {
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-violet-500/20 bg-[#090912] p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-zinc-400">TRANSACTION PIPELINE</span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
            ACID · COMMITTED
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2">
          {[
            { label: 'JWT + RBAC', sub: 'Blacklist Check', color: 'border-violet-500/40 text-violet-300' },
            { label: 'Mongo Session', sub: 'Atomic Commit', color: 'border-emerald-500/40 text-emerald-300' },
            { label: 'Double-Entry', sub: 'Immutable Log', color: 'border-sky-500/40 text-sky-300' },
          ].map((node) => (
            <div
              key={node.label}
              className={`rounded-lg border bg-white/[0.03] p-2 text-center ${node.color}`}
            >
              <div className="font-mono text-[10px] font-semibold">{node.label}</div>
              <div className="mt-0.5 text-[9px] text-zinc-400">{node.sub}</div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
          <span>MVC + Service Layer</span>
          <span className="text-violet-400">Idempotency Guard</span>
        </div>
      </div>
    );
  }

  const bars = [26, 48, 34, 68, 52, 86, 62, 44, 78, 56, 38, 72, 46, 60, 32, 50];
  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-violet-500/20 bg-[#090912] p-3.5">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-zinc-400">SOUNDIFY STREAM</span>
        <span className="rounded border border-violet-500/30 bg-violet-500/15 px-2 py-0.5 text-violet-300">
          USER &amp; ARTIST RBAC
        </span>
      </div>

      <div className="flex h-20 items-end justify-center gap-1.5 px-2">
        {bars.map((height, idx) => (
          <motion.span
            key={idx}
            animate={{ scaleY: [0.65, 1, 0.72] }}
            transition={{
              duration: 1.8 + (idx % 4) * 0.3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.06,
            }}
            style={{ height: `${height}%`, transformOrigin: 'bottom' }}
            className="w-1.5 rounded-full bg-gradient-to-t from-violet-600 via-purple-400 to-fuchsia-300"
          />
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>Express 5 + React Context</span>
        <span className="text-violet-400">Multer → ImageKit</span>
      </div>
    </div>
  );
}

const SECONDARY_FILTERS = ['All', 'Full Stack', 'Frontend', 'AI'] as const;
type SecondaryFilter = (typeof SECONDARY_FILTERS)[number];

const FLAGSHIP_ACCENTS: Record<string, string> = {
  archlive: '#22d3ee',
  nexora: '#38bdf8',
  aegis: '#10b981',
  soundify: '#a855f7',
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<SecondaryFilter>('All');

  const flagship = PROJECTS.filter((p) => p.tier === 'flagship');
  const secondary = PROJECTS.filter(
    (p) => p.tier === 'secondary' && (filter === 'All' || p.category === filter)
  );

  // Lock background page scroll cleanly while modal is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
              02 / 07
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured Projects
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)]">
              Curated systems showcasing real-time agentic AI, geospatial discovery, ACID transactions, and full-stack product craft.
            </p>
          </div>

          <a
            href={PROFILE.githubAllRepos}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all hover:border-violet-500/50 hover:text-violet-500 sm:self-auto"
          >
            View All Repos on GitHub
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>

        {/* Flagship 3-Column 3D-Tilt Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {flagship.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE }}
              className="h-full"
            >
              <SpotlightCard
                tiltStrength={9}
                accentColor={FLAGSHIP_ACCENTS[project.id] ?? '#8b5cf6'}
                showTopAccent
                className="flex h-full flex-col p-5 hover:shadow-violet-sm"
              >
                <div className="relative">
                  <ProjectPreview type={project.visualType} />
                </div>

                <div className="relative mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-violet-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {project.period}
                  </span>
                </div>

                <h3 className="relative mt-3 font-display text-xl font-bold text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="relative mt-1 text-xs font-medium text-violet-600 dark:text-violet-300">
                  {project.tagline}
                </p>
                <p className="relative mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>

                <div className="relative mt-4 flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-violet-700 dark:text-violet-200"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="relative mt-4 flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {project.tech.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="relative mt-auto flex flex-wrap items-center gap-2 pt-5">
                  {project.architecture && (
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white transition-all hover:bg-violet-500"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      Architecture
                    </button>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-600 dark:text-violet-300 transition-colors hover:bg-violet-500 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-violet-500/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Code
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Secondary Builds with 3D Tilt */}
        <div className="mt-16">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                More Engineering Builds
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Full-stack utilities, AI assistants, and interactive React applications from GitHub.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SECONDARY_FILTERS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                    filter === cat
                      ? 'bg-violet-600 text-white shadow-violet-sm'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-500/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {secondary.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                >
                  <SpotlightCard tiltStrength={11} className="flex h-full flex-col p-5">
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-violet-500">
                        {project.category}
                      </span>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="text-[var(--text-muted)] transition-colors hover:text-violet-500"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>

                    <h4 className="relative mt-2 font-display text-base font-bold text-[var(--text-primary)]">
                      {project.title}
                    </h4>
                    <p className="relative mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    <div className="relative mt-auto flex flex-wrap gap-1.5 pt-4">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fixed-Header, Mouse-Wheel-Scrollable Architecture Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.architecture && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-violet-500/35 bg-[var(--bg-elevated)] shadow-2xl"
            >
              {/* Pinned Header — X Button Always Visible */}
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-5 sm:px-8">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-500">
                    System Architecture Blueprint
                  </span>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {selectedProject.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono text-[var(--text-secondary)]">
                    {selectedProject.architecture.pattern}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/50 hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Body (Lenis-exempt for smooth wheel & trackpad scrolling) */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8"
              >
                {/* Request Flow Pipeline */}
                <div>
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <Terminal className="h-3.5 w-3.5 text-violet-500" />
                    Request &amp; Data Pipeline
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.architecture.pipeline.map((step, i) => (
                      <div key={step} className="flex items-center gap-2">
                        <span className="rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 font-mono text-xs font-medium text-[var(--text-primary)]">
                          {step}
                        </span>
                        {i < selectedProject.architecture!.pipeline.length - 1 && (
                          <span className="font-mono text-xs text-violet-500">→</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Security & Engineering Guarantees */}
                <div className="mt-6">
                  <h4 className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                    Security &amp; Engineering Guarantees
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.architecture.securityHighlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Representative Endpoints */}
                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    Key REST Endpoints
                  </h4>
                  <div className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)] p-3.5">
                    {selectedProject.architecture.keyEndpoints.map((ep) => (
                      <div
                        key={ep.path}
                        className="flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-2 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-2 font-mono text-xs">
                          <span className="rounded bg-violet-500/20 px-2 py-0.5 text-[10px] font-bold text-violet-500 dark:text-violet-300">
                            {ep.method}
                          </span>
                          <span className="text-[var(--text-primary)]">{ep.path}</span>
                        </div>
                        <span className="text-xs text-[var(--text-muted)]">{ep.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pinned Footer */}
              <div className="flex shrink-0 flex-col justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  {selectedProject.architecture.deployment}
                </p>
                <div className="flex items-center gap-2.5">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live App
                    </a>
                  )}
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-violet-500/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub Repo
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}