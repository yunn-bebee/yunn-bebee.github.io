import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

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
            <div className="px-6 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                  arbitra.asia — Software Studio
                </span>
              </div>
              <span
                aria-hidden="true"
                className="font-mono text-xs text-[var(--text-muted)] tracking-widest select-none"
              >
                [_] [□] [×]
              </span>
            </div>

            <div className="p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)]">
                  Software Studio
                </p>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]"
                  style={{ textWrap: 'balance' }}
                >
                  Arbitra · Founder &amp; Lead Developer
                </h2>
                <p className="text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                  Arbitra is my small software studio in Yangon delivering custom websites
                  and web applications for local clients. Through Arbitra, I handle
                  requirements, UI architecture, development, and deployment—including a
                  library management system actively used by a client today.
                </p>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
