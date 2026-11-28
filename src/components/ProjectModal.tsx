import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Monitor, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { hasRealUrl } from '../utils/portfolioLogic';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  const showLiveButton = project ? hasRealUrl(project.liveUrl) : false;
  const showRepoButton = project ? hasRealUrl(project.repoUrl) : false;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface-solid)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Titlebar */}
            <div className="sticky top-0 z-10 px-6 py-3.5 bg-[var(--bg-surface-muted)]/90 backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-xs text-[var(--text-secondary)] truncate">
                  {project.windowFile}
                </span>
                <span aria-hidden="true" className="text-[var(--text-muted)]">
                  ·
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] whitespace-nowrap">
                  {project.statusBadge}
                </span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={`Close ${project.title} case study`}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Visual Preview */}
            <div className="h-52 sm:h-64 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] overflow-hidden flex items-center justify-center">
              {project.screenshot ? (
                <img
                  src={project.screenshot}
                  alt={project.screenshotAlt || `${project.title} preview`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
                  <Monitor className="w-8 h-8 text-[var(--accent-primary)] mb-2" aria-hidden="true" />
                  <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    [ADD SCREENSHOT]
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Preview image slot for {project.title}
                  </p>
                </div>
              )}
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h2
                  id="modal-project-title"
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-2"
                >
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-subtle)]">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1.5">
                    Problem
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1.5">
                    What I built
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.caseStudy.whatIBuilt}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1.5">
                    Stack
                  </h3>
                  <p className="font-mono text-xs text-[var(--text-primary)] leading-relaxed">
                    {project.caseStudy.stack.join(' · ')}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-1.5">
                    Result
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.caseStudy.result}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4">
                {showLiveButton || showRepoButton ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {showLiveButton && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold brand-gradient text-[var(--accent-fg)] shadow-md"
                      >
                        <span>Live demo</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                    {showRepoButton && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                      >
                        <span>Source on GitHub</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ) : (
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {project.statusBadge === 'Client project (private)'
                      ? 'Private client delivery — live deployment and source are restricted.'
                      : 'Project URL: [ADD LINK]'}
                  </p>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
