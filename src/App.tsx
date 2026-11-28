import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientGridCanvas } from './components/AmbientGridCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ArbitraSection } from './components/ArbitraSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ProjectModal } from './components/ProjectModal';
import { TimelineSection } from './components/TimelineSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { ProjectItem } from './data/portfolioData';
import {
  normalizeColorMode,
  normalizePalette,
  type ColorMode,
  type PaletteId,
} from './utils/portfolioLogic';

const STORAGE_MODE_KEY = 'bebee-color-mode';
const STORAGE_PALETTE_KEY = 'bebee-palette';

function getInitialColorMode(): ColorMode {
  if (typeof window === 'undefined') return 'light';
  const saved = window.localStorage.getItem(STORAGE_MODE_KEY);
  if (saved) return normalizeColorMode(saved);
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialPalette(): PaletteId {
  if (typeof window === 'undefined') return 'lavender';
  return normalizePalette(window.localStorage.getItem(STORAGE_PALETTE_KEY));
}

export function App() {
  const [colorMode, setColorMode] = useState<ColorMode>(getInitialColorMode);
  const [palette, setPalette] = useState<PaletteId>(getInitialPalette);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', colorMode === 'dark');
    window.localStorage.setItem(STORAGE_MODE_KEY, colorMode);
  }, [colorMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
    window.localStorage.setItem(STORAGE_PALETTE_KEY, palette);
  }, [palette]);

  useEffect(() => {
    const sectionIds = ['about', 'skills', 'arbitra', 'projects', 'experience'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.4, 0.7],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleToggleColorMode = () => {
    setColorMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] relative overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent-primary)] focus:text-[var(--accent-fg)] focus:text-xs focus:font-semibold"
        >
          Skip to main content
        </a>

        <AmbientGridCanvas colorMode={colorMode} palette={palette} />
        <Navbar activeSection={activeSection} />

        <main id="main-content">
          <HeroSection
            colorMode={colorMode}
            palette={palette}
            onToggleColorMode={handleToggleColorMode}
            onSelectPalette={setPalette}
          />
          <AboutSection />
          <SkillsSection />
          <ArbitraSection />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <TimelineSection />
          <CertificatesSection />
          <ContactSection />
        </main>

        <Footer />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
