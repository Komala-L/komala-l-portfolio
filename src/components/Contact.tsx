import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <SpotlightCard className="relative overflow-hidden p-8 sm:p-12">
            {/* Soft violet glow */}
            <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-violet-600/25 blur-[100px]" />

            <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left CTA Copy */}
              <div className="lg:col-span-7">
                <span className="font-mono text-xs font-semibold tracking-[0.22em] text-violet-500">
                  07 / 07 · LET&apos;S CONNECT
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[var(--text-primary)]">
                  Got an idea or role?{' '}
                  <span className="text-violet-gradient">Let&apos;s build it together.</span>
                </h2>
                <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                  Open to Backend, Full-Stack, and MERN engineering internships, full-time opportunities, and ambitious product collaborations.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-violet-glow transition-all hover:scale-[1.02] hover:brightness-110"
                  >
                    Say Hello
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>

                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-all hover:border-violet-500/50"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-500" />
                        Email Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-violet-500" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Right Direct Channels Card */}
              <div className="space-y-3 lg:col-span-5">
                {[
                  {
                    icon: Mail,
                    label: 'Email',
                    value: PROFILE.email,
                    href: `mailto:${PROFILE.email}`,
                  },
                  {
                    icon: MapPin,
                    label: 'Location',
                    value: PROFILE.location,
                  },
                  {
                    icon: Linkedin,
                    label: 'LinkedIn',
                    value: 'linkedin.com/in/komala--l',
                    href: PROFILE.linkedin,
                  },
                  {
                    icon: Github,
                    label: 'GitHub',
                    value: 'github.com/Komala-L',
                    href: PROFILE.github,
                  },
                ].map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <div className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/90 px-4 py-3.5 transition-all hover:border-violet-500/45">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-violet-500 dark:text-violet-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                            {label}
                          </p>
                          <p className="truncate text-sm font-medium text-[var(--text-primary)]">
                            {value}
                          </p>
                        </div>
                      </div>
                      {href && (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                      )}
                    </div>
                  );

                  return href ? (
                    <a
                      key={label}
                      href={href}
                      target={label === 'Email' ? undefined : '_blank'}
                      rel={label === 'Email' ? undefined : 'noreferrer'}
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={label}>{content}</div>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}