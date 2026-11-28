import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import { ABOUT_CONFIG_JSON, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="about"
      className="relative z-10 py-20 sm:py-24 bg-[var(--bg-tint)]/70 border-y border-[var(--border-subtle)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
              My Background
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              About Me
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Retro Terminal / JSON Config Block */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-3xl blur-xl opacity-25 brand-gradient"
                />
                <div className="relative glass-card rounded-3xl border border-[var(--border-subtle)] overflow-hidden">
                  <div className="px-5 py-3.5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-xs text-[var(--accent-primary)] font-semibold">
                        &gt;_
                      </span>
                      <span className="font-mono text-xs text-[var(--text-secondary)] truncate">
                        profile.config.json
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-5 sm:p-6 overflow-x-auto font-mono text-xs leading-relaxed text-[var(--text-primary)]">
                    <code>{JSON.stringify(ABOUT_CONFIG_JSON, null, 2)}</code>
                  </pre>

                  <div className="px-5 py-3.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>Yangon, Myanmar</span>
                    <span className="font-mono text-[var(--accent-primary)] font-medium">
                      Remote-ready
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Editorial Narrative */}
            <div className="lg:col-span-7 space-y-5">
              <p
                className="text-2xl font-bold text-[var(--text-primary)] font-serif italic leading-snug"
                style={{ textWrap: 'balance' }}
              >
                “Connecting clean system logic with expressive, responsive interfaces.”
              </p>

              <p className="text-[var(--text-secondary)] leading-relaxed">
                I’m Yunn Thu Thu—known as Bebee—a React and TypeScript developer based in
                Yangon, Myanmar, who also builds full-stack web applications with Laravel
                and PHP.
              </p>

              <p className="text-[var(--text-secondary)] leading-relaxed">
                I graduated with First Class Honours in Computing from the University of
                Greenwich in 2025 and am currently pursuing my MSc in Computer Science at
                the University of Wolverhampton (expected September 2027). Alongside my
                studies, I run{' '}
                <a
                  href={PROFILE.arbitraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                >
                  Arbitra
                </a>
                , a small software studio where I built a library management system now in
                real-world client use.
              </p>

              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-6">
                <h3 className="font-bold text-base text-[var(--text-primary)] mb-1.5">
                  What I’m looking for next
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {PROFILE.availability} (C1 English via EF SET), and I am particularly
                  interested in building practical, human-centered products with AI tools.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
