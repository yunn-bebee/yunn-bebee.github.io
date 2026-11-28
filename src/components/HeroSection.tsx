import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Code2, Download, Mail, Moon, Palette, Sparkles, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ColorMode, PaletteId } from '../utils/portfolioLogic';

interface HeroSectionProps {
  colorMode: ColorMode;
  palette: PaletteId;
  onToggleColorMode: () => void;
  onSelectPalette: (palette: PaletteId) => void;
}

const ROLES = [
  'Bebee.',
  'React & TypeScript Developer.',
  'Laravel & PHP Builder.',
  'Founder of Arbitra.',
];

export function HeroSection({
  colorMode,
  palette,
  onToggleColorMode,
  onSelectPalette,
}: HeroSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(ROLES[0].length);
  const [isDeleting, setIsDeleting] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setRoleIndex(0);
      setTypedLength(ROLES[0].length);
      return;
    }

    const currentRole = ROLES[roleIndex];
    let delay = isDeleting ? 38 : 78;

    if (!isDeleting && typedLength === currentRole.length) {
      delay = 1700;
    } else if (isDeleting && typedLength === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedLength === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && typedLength === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setTypedLength((prev) => prev + (isDeleting ? -1 : 1));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [roleIndex, typedLength, isDeleting, shouldReduceMotion]);

  const displayedRole = shouldReduceMotion
    ? ROLES[0]
    : ROLES[roleIndex].slice(0, typedLength);

  return (
    <section
      id="top"
      className="relative z-10 pt-6 pb-16 sm:pt-10 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Compact Appearance & Location Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-10 pb-4 border-b border-[var(--border-subtle)]">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            {PROFILE.location} · {PROFILE.englishLevel}
          </p>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Appearance settings"
          >
            <div className="inline-flex items-center p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <span className="px-2 text-xs font-medium text-[var(--text-muted)] inline-flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Palette</span>
              </span>
              <button
                type="button"
                onClick={() => onSelectPalette('lavender')}
                aria-pressed={palette === 'lavender'}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  palette === 'lavender'
                    ? 'brand-gradient text-[var(--accent-fg)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Lavender
              </button>
              <button
                type="button"
                onClick={() => onSelectPalette('coral')}
                aria-pressed={palette === 'coral'}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  palette === 'coral'
                    ? 'brand-gradient text-[var(--accent-fg)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Coral
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleColorMode}
              aria-label={
                colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
            >
              {colorMode === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Hero Split */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-10">
          {/* Left Copy */}
          <div className="w-full lg:w-3/5 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs sm:text-sm font-semibold text-[var(--accent-primary)] mb-4">
                Frontend Developer & Founder of Arbitra
              </p>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[var(--text-primary)] leading-[1.12] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Hi, I’m{' '}
                <span className="brand-gradient-text whitespace-nowrap">
                  Yunn Thu Thu
                </span>
                <span className="block text-xl sm:text-2xl lg:text-3xl font-medium text-[var(--text-secondary)] mt-3 font-serif italic">
                  Known as{' '}
                  <span
                    aria-hidden="true"
                    className="text-[var(--accent-primary)] border-r-2 border-[var(--accent-primary)] pr-1"
                  >
                    {displayedRole}
                  </span>
                  <span className="sr-only">Bebee</span>
                </span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              I build responsive, accessible web applications with{' '}
              <strong className="font-semibold text-[var(--text-primary)]">React</strong>{' '}
              and{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                TypeScript
              </strong>
              , alongside modular{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                Laravel &amp; PHP
              </strong>{' '}
              backends, blending clean modern engineering with playful retro-OS personality.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap justify-center lg:justify-start items-center gap-3.5"
            >
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-semibold brand-gradient text-[var(--accent-fg)] shadow-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>View Projects</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href={PROFILE.cvPath}
                download="Yunn_Thu_Thu_CV.pdf"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>Download CV</span>
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--border-strong)] transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Contact</span>
              </motion.a>
            </motion.div>

            {/* Highlighted Factual Credentials Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-[var(--border-subtle)] mt-10 pt-7 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="block text-lg sm:text-xl font-extrabold text-[var(--accent-primary)]">
                  First Class
                </span>
                <span className="text-xs text-[var(--text-muted)] font-medium">
                  BSc Computing (2025)
                </span>
              </div>
              <div>
                <span className="block text-lg sm:text-xl font-extrabold text-[var(--accent-primary)]">
                  MSc CS
                </span>
                <span className="text-xs text-[var(--text-muted)] font-medium">
                  Expected Sept 2027
                </span>
              </div>
              <div>
                <span className="block text-lg sm:text-xl font-extrabold text-[var(--accent-primary)]">
                  C1 Level
                </span>
                <span className="text-xs text-[var(--text-muted)] font-medium">
                  English (EF SET)
                </span>
              </div>
            </div>
          </div>

          {/* Right Portrait & Playful Floating Retro-OS Accents */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full lg:w-2/5 flex justify-center"
          >
            <div className="relative max-w-[300px] sm:max-w-[340px] w-full aspect-square">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.5rem] blur-2xl opacity-50 brand-gradient"
              />

              <div className="relative w-full h-full bg-[var(--bg-surface-solid)] p-3 rounded-[2.5rem] shadow-2xl border border-[var(--border-subtle)] transform rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[var(--bg-surface-muted)] border-2 border-dashed border-[var(--border-strong)] flex items-center justify-center">
                  {!avatarError ? (
                    <img
                      src="https://avatars.githubusercontent.com/u/92681104?v=4"
                      alt="Yunn Thu Thu (Bebee)"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center brand-gradient text-[var(--accent-fg)]">
                      <span className="font-serif italic text-4xl font-bold mb-1">
                        Bebee
                      </span>
                      <span className="font-mono text-xs opacity-90">
                        Yunn Thu Thu
                      </span>
                    </div>
                  )}
                </div>

                {/* Tactile Retro-OS & Studio Badges */}
                <div className="absolute -top-3.5 -left-3.5 bg-[var(--bg-surface-solid)] py-2 px-3.5 rounded-2xl shadow-lg border border-[var(--border-subtle)] flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    React · TS
                  </span>
                </div>

                <div className="absolute -bottom-3.5 -right-3.5 bg-[var(--bg-surface-solid)] py-2 px-3.5 rounded-2xl shadow-lg border border-[var(--border-subtle)] flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[var(--accent-secondary)]" aria-hidden="true" />
                  <span className="font-mono text-xs font-bold text-[var(--text-primary)]">
                    Arbitra Founder
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
