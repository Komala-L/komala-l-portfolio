import { useState, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

// Keeps 100% of the centered rock, glass slab & ring solid while cleanly fading outer corners
const HERO_MASK_STYLE = {
  WebkitMaskImage:
    'radial-gradient(ellipse 47% 49% at 50% 50%, #000 76%, transparent 100%)',
  maskImage:
    'radial-gradient(ellipse 47% 49% at 50% 50%, #000 76%, transparent 100%)',
} as const;

const FLOATING_MOTES = [
  { top: '16%', left: '22%', size: 4, delay: 0, duration: 4.2 },
  { top: '28%', right: '18%', size: 5, delay: 0.9, duration: 5.1 },
  { bottom: '24%', left: '16%', size: 3, delay: 1.5, duration: 4.6 },
  { bottom: '18%', right: '26%', size: 4, delay: 0.4, duration: 5.5 },
  { top: '52%', right: '10%', size: 3, delay: 2.1, duration: 4.0 },
];

export function Hero() {
  const [cursor, setCursor] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setCursor({ x: normX, y: normY, active: true });
  };

  const handleMouseLeave = () => {
    setCursor({ x: 0, y: 0, active: false });
  };

  const scrollToProjects = () => {
    document
      .getElementById('projects')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 px-4 sm:px-6"
    >
      {/* Unified Ambient Glow Bridging Left Copy & Right 3D Sculpture */}
      <div className="pointer-events-none absolute top-[12%] left-[18%] h-[480px] w-[72%] rounded-full bg-gradient-to-r from-violet-600/10 via-purple-600/18 to-violet-500/20 dark:from-violet-600/12 dark:via-purple-600/22 dark:to-violet-500/25 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-[-8%] left-[-6%] h-[340px] w-[340px] rounded-full bg-purple-500/10 dark:bg-purple-700/15 blur-[130px]" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-12">
        {/* Left Copy Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-violet-500" />
            <span className="font-mono text-xs font-medium tracking-[0.26em] uppercase text-[var(--text-secondary)]">
              Hello, I&apos;m
            </span>
          </div>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.04] text-[var(--text-primary)]">
            Komala <span className="text-violet-gradient">L.</span>
          </h1>

          <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-violet-600 dark:text-violet-400">
            {PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
            {PROFILE.heroTagline}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <button
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-7 py-3.5 text-sm font-semibold text-white shadow-violet-glow transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.99]"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href={PROFILE.resumePath}
              download="Komala_L_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] backdrop-blur-md transition-all duration-200 hover:border-violet-500/50 hover:shadow-violet-sm"
            >
              <Download className="h-4 w-4 text-violet-500" />
              Download Resume
            </a>
          </div>

          {/* Quick Social Links */}
          <div className="mt-10 flex items-center gap-3">
            {[
              { href: PROFILE.github, label: 'GitHub', icon: Github },
              { href: PROFILE.linkedin, label: 'LinkedIn', icon: Linkedin },
              { href: `mailto:${PROFILE.email}`, label: 'Email', icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={label === 'Email' ? undefined : '_blank'}
                rel={label === 'Email' ? undefined : 'noreferrer'}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-500/50 hover:text-violet-500 dark:hover:text-violet-300"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <span className="ml-2 hidden sm:inline-block font-mono text-xs text-[var(--text-muted)]">
              {PROFILE.subRole} · Bengaluru, IN
            </span>
          </div>
        </motion.div>

        {/* Right 3D Obsidian Stage — Zero Isolating Ancestors So Grid Blends Right Through */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="relative flex h-[360px] w-[360px] sm:h-[480px] sm:w-[480px] lg:h-[540px] lg:w-[540px] items-center justify-center">
            {/* Soft Pulsing Aura Behind Sculpture */}
            <div
              style={{
                transform: `translate3d(${cursor.x * -20}px, ${cursor.y * -20}px, 0)`,
                transition: cursor.active
                  ? 'transform 160ms ease-out'
                  : 'transform 600ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute inset-10 flex items-center justify-center"
            >
              <div className="h-72 w-72 sm:h-80 sm:w-80 rounded-full bg-gradient-to-tr from-violet-600/30 via-purple-500/20 to-fuchsia-400/20 blur-[95px] animate-pulse-soft" />
            </div>

            {/* Blended 3D Tilted Sculpture (screen in dark, multiply in light) */}
            <div
              style={{
                transform: `perspective(1200px) translate3d(${cursor.x * 22}px, ${cursor.y * 18}px, 0) rotateX(${cursor.y * -14}deg) rotateY(${cursor.x * 16}deg)`,
                transition: cursor.active
                  ? 'transform 140ms ease-out'
                  : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative h-full w-full mix-blend-multiply dark:mix-blend-screen select-none"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
                className="h-full w-full"
              >
                <motion.div
                  animate={{ y: [-10, 10, -10], rotate: [-1.2, 1.2, -1.2] }}
                  transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
                  style={HERO_MASK_STYLE}
                  className="relative h-full w-full"
                >
                  <img
                    src="/hero-obsidian-dark.png"
                    alt="Floating obsidian rock with translucent glass slab and glowing electric-violet orbital ring"
                    draggable={false}
                    className="pointer-events-none hidden h-full w-full object-contain brightness-[0.96] contrast-[1.12] dark:block"
                  />
                  <img
                    src="/hero-obsidian-light.png"
                    alt="Floating obsidian rock with translucent glass slab and glowing electric-violet orbital ring"
                    draggable={false}
                    className="pointer-events-none block h-full w-full object-contain brightness-[1.04] contrast-[1.08] dark:hidden"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Foreground Floating Violet Dust Motes */}
            <div
              style={{
                transform: `translate3d(${cursor.x * 34}px, ${cursor.y * 30}px, 0)`,
                transition: cursor.active
                  ? 'transform 180ms ease-out'
                  : 'transform 650ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="pointer-events-none absolute inset-0"
            >
              {FLOATING_MOTES.map((mote, idx) => (
                <motion.span
                  key={idx}
                  animate={{
                    y: [-8, 8, -8],
                    opacity: [0.35, 0.95, 0.35],
                    scale: [0.9, 1.25, 0.9],
                  }}
                  transition={{
                    duration: mote.duration,
                    delay: mote.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    top: mote.top,
                    bottom: mote.bottom,
                    left: mote.left,
                    right: mote.right,
                    width: mote.size,
                    height: mote.size,
                  }}
                  className="absolute rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.95)]"
                />
              ))}
            </div>

            {/* Minimal Right-Edge Editorial Accent */}
            <div className="pointer-events-none absolute right-0 bottom-8 hidden items-center gap-3 xl:flex">
              <div className="text-right font-mono text-[11px] leading-snug tracking-wider text-[var(--text-secondary)]">
                <div>Architect.</div>
                <div>Build.</div>
                <div className="text-violet-500 dark:text-violet-400">Ship.</div>
              </div>
              <span className="h-12 w-[2px] rounded-full bg-gradient-to-b from-violet-400 via-purple-500 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Mouse Indicator */}
      <button
        onClick={() =>
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[var(--text-muted)] transition-colors hover:text-violet-400 sm:flex"
      >
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-current p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1 rounded-full bg-violet-500"
          />
        </span>
      </button>
    </section>
  );
}