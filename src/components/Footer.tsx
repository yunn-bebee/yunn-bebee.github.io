import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <a href="#top" className="text-xl font-extrabold tracking-tight">
            <span className="brand-gradient-text">Bebee</span>
            <span className="text-[var(--accent-secondary)]">.</span>
          </a>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            &copy; 2026 {PROFILE.fullName} ({PROFILE.nickname}) · {PROFILE.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
          <a
            href={PROFILE.arbitraUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            Arbitra
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
