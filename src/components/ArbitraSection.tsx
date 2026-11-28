import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function ArbitraLogo() {
  return (
    <div className="inline-flex items-center gap-3.5">
      <div className="w-14 h-14 rounded-2xl bg-white p-1.5 border border-[var(--border-subtle)] shadow-md flex items-center justify-center shrink-0">
        <img
          src="/assets/aistudio/arbitra_9869167d.png"
          alt="Arbitra software studio logo"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain"
        />
      </div>

      <div>
        <div className="flex items-center gap-2">
          <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Arbitra
          </span>
          <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[var(--accent-soft)] text-[var(--accent-soft-text)]">
            Studio
          </span>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          arbitra.asia
        </span>
      </div>
    </div>
  );
}

export function ArbitraSection() {
  return (
    <section
      id="arbitra"
      className="relative z-10 py-16 sm:py-20 bg-[var(--bg-tint)]/70 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[2rem] blur-2xl opacity-20 brand-gradient"
          />

          <div className="relative glass-card rounded-3xl border border-[var(--border-subtle)] overflow-hidden">
            {/* Clean Browser Header */}
            <div className="px-6 py-3.5 bg-[var(--bg-surface-muted)]/70 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                </span>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-canvas)]/80 border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-secondary)] truncate">
                  <Globe className="w-3.5 h-3.5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span className="truncate">https://arbitra.asia</span>
                </div>
              </div>

              <span className="hidden sm:inline font-mono text-[11px] font-medium text-[var(--text-muted)] shrink-0">
                Software Studio
              </span>
            </div>

            <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Studio Overview & Logo */}
              <div className="lg:col-span-7 space-y-5">
                <ArbitraLogo />

                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]"
                  style={{ textWrap: 'balance' }}
                >
                  Founder &amp; Lead Developer
                </h2>

                <p className="text-[var(--text-secondary)] leading-relaxed max-w-xl">
                  Arbitra is my small software studio in Yangon building tailored websites and
                  web applications for local clients. I lead product planning, UI design,
                  frontend and backend engineering, and deployment, including a library
                  management system actively used by a client today.
                </p>

                <div>
                  <motion.a
                    href={PROFILE.arbitraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold brand-gradient text-[var(--accent-fg)] shadow-lg hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <span>Visit arbitra.asia</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>

              {/* Right Studio Fact Sheet */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/80 p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                    <span className="font-mono text-xs font-semibold text-[var(--accent-primary)] uppercase tracking-wider">
                      Studio Profile
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      Yangon, Myanmar
                    </span>
                  </div>

                  <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          End-to-end delivery:
                        </strong>{' '}
                        Client discovery, UI design, React &amp; Laravel implementation.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          Shipped client software:
                        </strong>{' '}
                        Offline-friendly Church Library Management System in daily use.
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[var(--accent-primary)] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="font-semibold text-[var(--text-primary)]">
                          Core tools:
                        </strong>{' '}
                        React, TypeScript, Tailwind CSS, Laravel, PHP.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
