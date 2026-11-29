import { ArrowUp, Github, Linkedin, Mail, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onReplayLoader: () => void;
}

export function Footer({ onReplayLoader }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-subtle)] py-10 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 font-display text-base font-bold text-white shadow-violet-sm">
            {PROFILE.displayBrand}
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {PROFILE.name}
            </p>
            <p className="font-mono text-[11px] text-[var(--text-muted)]">
              © {new Date().getFullYear()} · Built with React, TypeScript &amp; Tailwind CSS
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={onReplayLoader}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)] transition-colors hover:border-violet-500/45 hover:text-violet-500"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay 0–100% Loader
          </button>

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
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/45 hover:text-violet-500"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white shadow-violet-sm transition-transform hover:-translate-y-0.5 hover:bg-violet-500"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}