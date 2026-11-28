import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export function TimelineSection() {
  return (
    <section
      id="experience"
      className="relative z-10 py-20 sm:py-24 bg-[var(--bg-tint)]/70 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
            My Journey
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Experience &amp; Education
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            Combining formal computing education with studio leadership and operational
            work experience.
          </p>
        </div>

        {/* Center-spine timeline on sm+, clean left-spine on mobile */}
        <ol className="relative max-w-4xl mx-auto before:absolute before:top-2 before:bottom-2 before:left-4 sm:before:left-1/2 before:w-[2px] before:bg-[var(--border-strong)]">
          {TIMELINE.map((entry, idx) => {
            const isLeft = idx % 2 === 1;
            return (
              <motion.li
                key={entry.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pl-12 sm:pl-0 sm:grid sm:grid-cols-2 sm:gap-10 mb-10 last:mb-0"
              >
                {/* Node marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-[7px] sm:left-1/2 sm:-ml-2.5 top-2 w-5 h-5 rounded-full border-[3px] border-[var(--bg-canvas)] brand-gradient shadow-sm z-10"
                />

                {/* Date Column */}
                <div
                  className={`hidden sm:block pt-1 ${
                    isLeft ? 'sm:col-start-2 sm:pl-6 text-left' : 'text-right pr-6'
                  }`}
                >
                  <p className="font-mono text-xs font-semibold text-[var(--accent-primary)] tabular-nums">
                    {entry.period}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    {entry.kind === 'experience' ? 'Experience' : 'Education'}
                  </p>
                </div>

                {/* Card Column */}
                <div
                  className={
                    isLeft
                      ? 'sm:col-start-1 sm:row-start-1 sm:pr-6'
                      : 'sm:pl-6'
                  }
                >
                  <div className="sm:hidden mb-2 flex items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[var(--accent-primary)] tabular-nums">
                      {entry.period}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {entry.kind === 'experience' ? 'Experience' : 'Education'}
                    </span>
                  </div>

                  <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      {entry.link ? (
                        <a
                          href={entry.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] hover:underline underline-offset-4"
                        >
                          <span>{entry.organization}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                          {entry.organization}
                        </span>
                      )}
                    </div>

                    <h3 className="text-lg font-extrabold text-[var(--text-primary)] mb-2">
                      {entry.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {entry.summary}
                    </p>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
