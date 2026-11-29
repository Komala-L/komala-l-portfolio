import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';
import type { ThemeMode } from '../hooks/useTheme';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'glass-card shadow-lg dark:shadow-black/40'
            : 'bg-transparent border border-transparent'
        }`}
      >
        {/* Brand Mark */}
        <button
          onClick={() => scrollTo('home')}
          className="group flex items-center gap-2.5 text-left"
          aria-label="Scroll to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 font-display text-lg font-bold text-white shadow-violet-sm transition-transform duration-200 group-hover:scale-105">
            {PROFILE.displayBrand}
          </span>
          <span className="hidden sm:inline-block font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            Komala <span className="text-violet-500">L.</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-purple-400"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Dark/Light Pill Toggle */}
          <button
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="relative flex h-9 w-16 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 transition-colors hover:border-[var(--border-accent)]"
          >
            <Sun className="ml-1 h-3.5 w-3.5 text-amber-500" />
            <Moon className="ml-auto mr-1 h-3.5 w-3.5 text-violet-400" />
            <motion.span
              layout
              transition={{ type: 'spring', stiffness: 450, damping: 32 }}
              className={`absolute h-7 w-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 shadow-violet-sm ${
                theme === 'dark' ? 'right-1' : 'left-1'
              }`}
            />
          </button>

          {/* Direct Resume Button */}
          <a
            href={PROFILE.resumePath}
            download="Komala_L_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 px-3.5 py-2 text-xs font-semibold text-violet-600 dark:text-violet-300 transition-all hover:bg-violet-500 hover:text-white hover:shadow-violet-sm"
            >
            <FileText className="h-3.5 w-3.5" />
            Download Resume 
            </a>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl glass-card p-3 lg:hidden shadow-xl"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    active === link.id
                      ? 'bg-violet-500/15 text-violet-500 dark:text-violet-300'
                      : 'text-[var(--text-secondary)] hover:bg-violet-500/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
            <a
                href={PROFILE.resumePath}
                download="Komala_L_Resume.pdf"
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 py-2.5 text-xs font-semibold text-white"
                >
                <FileText className="h-3.5 w-3.5" />
                Download Resume PDF
                </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}