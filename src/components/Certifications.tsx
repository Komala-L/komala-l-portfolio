import { useEffect, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, CheckCircle2, ExternalLink, ShieldCheck, Sparkles, X } from 'lucide-react';
import { CERTIFICATIONS, type CertificationItem } from '../data/portfolioData';

const EASE = [0.22, 1, 0.36, 1] as const;

const CERT_FILTERS: Array<'All' | CertificationItem['category']> = [
  'All',
  'Engineering',
  'Frontend',
  'AI & DSA',
  'Career',
];

function TiltCredentialCard({
  cert,
  onSelect,
}: {
  cert: CertificationItem;
  onSelect: (cert: CertificationItem) => void;
}) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 12,
      rotateY: (x - 0.5) * 14,
      glareX: x * 100,
      glareY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div className="[perspective:1000px] h-full">
      <button
        type="button"
        onClick={() => onSelect(cert)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(0)`,
          transition: tilt.active
            ? 'transform 100ms ease-out, border-color 200ms ease'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease',
        }}
        className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl glass-card p-5 text-left"
      >
        <div
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${tilt.glareX}% ${tilt.glareY}%, ${cert.accent}28, transparent 70%)`,
          }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        <div
          style={{ background: `linear-gradient(90deg, ${cert.accent}, #8b5cf6)` }}
          className="absolute inset-x-0 top-0 h-[3px] opacity-80"
        />

        <div className="relative flex w-full items-start justify-between gap-3">
          <span
            style={{
              backgroundColor: `${cert.accent}1a`,
              borderColor: `${cert.accent}45`,
              color: cert.accent,
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
          >
            <Award className="h-3 w-3" />
            {cert.category}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{cert.date}</span>
        </div>

        <h3 className="relative mt-4 font-display text-base font-bold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-violet-500 dark:group-hover:text-violet-300">
          {cert.title}
        </h3>
        <p className="relative mt-1 text-xs font-medium text-[var(--text-secondary)]">
          {cert.issuer}
        </p>

        <p className="relative mt-3 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
          {cert.summary}
        </p>

        <div className="relative mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {cert.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 font-mono text-[10px]">
            <span className="max-w-[65%] truncate text-[var(--text-muted)]">
              {cert.credentialId ? `ID: ${cert.credentialId}` : 'Verified Credential'}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-violet-600 dark:text-violet-300">
              <Sparkles className="h-3 w-3" />
              Inspect
            </span>
          </div>
        </div>
      </button>
    </div>
  );
}

export function Certifications() {
  const [activeFilter, setActiveFilter] = useState<'All' | CertificationItem['category']>('All');
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visible =
    activeFilter === 'All'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeFilter);

  useEffect(() => {
    if (!selectedCert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="certifications" className="relative py-24 px-4 sm:px-6">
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
              06 / 07
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Certifications &amp; Credentials
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Hover any credential card for 3D inspection or click to view the full certificate and verification ID.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CERT_FILTERS.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`rounded-full px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                  activeFilter === category
                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-violet-sm'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-violet-500/40'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28 }}
              >
                <TiltCredentialCard cert={cert} onSelect={setSelectedCert} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fixed-Header, Mouse-Wheel-Scrollable Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            data-lenis-prevent
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.25, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              data-lenis-prevent
              className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-violet-500/35 bg-[var(--bg-elevated)] shadow-2xl"
            >
              {/* Pinned Header — X Button Always Visible */}
              <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-5">
                <div>
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-violet-500">
                    <ShieldCheck className="h-4 w-4" />
                    {selectedCert.issuer}
                  </div>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {selectedCert.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-violet-500/50 hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Middle Body (Lenis-exempt) */}
              <div
                data-lenis-prevent
                className="flex-1 overflow-y-auto overscroll-contain px-6 py-5"
              >
                <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-base)]">
                  {!failedImages[selectedCert.id] ? (
                    <img
                      src={selectedCert.imagePath}
                      alt={selectedCert.title}
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [selectedCert.id]: true }))
                      }
                      className="max-h-[380px] w-full bg-black/20 object-contain"
                    />
                  ) : (
                    <div className="relative flex flex-col items-center justify-center p-8 text-center">
                      <div
                        style={{
                          backgroundColor: `${selectedCert.accent}20`,
                          color: selectedCert.accent,
                        }}
                        className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl"
                      >
                        <Award className="h-7 w-7" />
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-500">
                        Certificate of Accomplishment
                      </p>
                      <h4 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                        {selectedCert.title}
                      </h4>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        Presented to{' '}
                        <span className="font-semibold text-[var(--text-primary)]">Komala L</span> by{' '}
                        {selectedCert.issuer}
                      </p>
                      <p className="mt-3 font-mono text-xs text-[var(--text-muted)]">
                        Issued: {selectedCert.date}
                        {selectedCert.credentialId ? ` · ID: ${selectedCert.credentialId}` : ''}
                      </p>
                    </div>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {selectedCert.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 font-mono text-[11px] text-violet-700 dark:text-violet-200"
                    >
                      <CheckCircle2 className="h-3 w-3 text-violet-500" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Pinned Footer */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-6 py-4">
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  Issued {selectedCert.date}
                  {selectedCert.credentialId ? ` · ${selectedCert.credentialId}` : ''}
                </span>
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                  >
                    Verify Officially
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}