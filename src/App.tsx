import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { useTheme } from './hooks/useTheme';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [showLoader, setShowLoader] = useState(true);
  const [loaderKey, setLoaderKey] = useState(0);

  const handleLoaderComplete = useCallback(() => {
    setShowLoader(false);
  }, []);

  const handleReplayLoader = useCallback(() => {
    window.scrollTo({ top: 0 });
    setLoaderKey((prev) => prev + 1);
    setShowLoader(true);
  }, []);

  // Initialize silky Lenis smooth scroll after preloader completes
  useEffect(() => {
    if (showLoader) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [showLoader]);

  return (
    <MotionConfig reducedMotion="user">
      {showLoader && <Preloader key={loaderKey} onComplete={handleLoaderComplete} />}

      <div className="relative min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] bg-architect-grid transition-colors duration-300">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer onReplayLoader={handleReplayLoader} />
      </div>
    </MotionConfig>
  );
}