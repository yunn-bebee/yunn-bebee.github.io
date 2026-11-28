import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Globe2, GraduationCap, MapPin, Sparkles } from 'lucide-react';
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left: Syntax-Highlighted Dark Code Card */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 flex flex-col">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-3xl blur-xl opacity-25 brand-gradient"
                />
                <div className="relative flex-1 flex flex-col rounded-3xl border border-purple-500/25 bg-[#150f24] text-slate-100 shadow-2xl overflow-hidden">
                  <div className="px-5 py-3.5 bg-[#1d1532] border-b border-white/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                      </span>
                      <span className="font-mono text-xs text-purple-200/85 truncate">
                        profile.config.json
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono border border-white/15 bg-white/5 text-purple-100 hover:bg-white/10 transition-colors shrink-0"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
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

                  {/* Syntax-colored JSON representation */}
                  <div className="p-5 sm:p-6 font-mono text-xs leading-6 overflow-x-auto flex-1">
                    <div className="text-slate-400">{'{'}</div>
                    <div className="pl-4">
                      <span className="text-pink-300">"developer"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.developer}"</span>
                      <span className="text-slate-400">,</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"nickname"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.nickname}"</span>
                      <span className="text-slate-400">,</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"location"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.location}"</span>
                      <span className="text-slate-400">,</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"studio"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.studio}"</span>
                      <span className="text-slate-400">,</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"english"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.english}"</span>
                      <span className="text-slate-400">,</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"focus"</span>
                      <span className="text-slate-400">: [</span>
                      <span className="text-amber-200">
                        {ABOUT_CONFIG_JSON.focus.map((item) => `"${item}"`).join(', ')}
                      </span>
                      <span className="text-slate-400">],</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-pink-300">"seeking"</span>
                      <span className="text-slate-400">: </span>
                      <span className="text-emerald-300">"{ABOUT_CONFIG_JSON.seeking}"</span>
                    </div>
                    <div className="text-slate-400">{'}'}</div>
                  </div>

                  <div className="px-5 py-3.5 bg-[#1d1532] border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-pink-300" aria-hidden="true" />
                      <span>{PROFILE.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-emerald-300 font-medium">
                      <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                      <span>Remote-ready</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Editorial Narrative + Structured Highlights */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="glass-card rounded-3xl border border-[var(--border-subtle)] p-7 sm:p-8 space-y-4">
                <p
                  className="text-2xl sm:text-[1.65rem] font-bold text-[var(--text-primary)] font-serif italic leading-snug"
                  style={{ textWrap: 'balance' }}
                >
                  “Connecting clean system logic with expressive, responsive interfaces.”
                </p>

                <p className="text-[var(--text-secondary)] leading-relaxed">
                  I’m Yunn Thu Thu (Bebee), a React and TypeScript developer based in Yangon,
                  Myanmar, who also builds full-stack web applications with Laravel and PHP.
                </p>

                <p className="text-[var(--text-secondary)] leading-relaxed">
                  I graduated with First Class Honours in Computing from the University of
                  Greenwich in 2025 and am pursuing my MSc in Computer Science at the
                  University of Wolverhampton (expected September 2027). Alongside my studies,
                  I founded{' '}
                  <a
                    href={PROFILE.arbitraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--accent-primary)] underline underline-offset-4"
                  >
                    Arbitra
                  </a>
                  , a small software studio where I built a library management system now in
                  active client use.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-soft-text)] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      Academic Track
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    First Class BSc (Hons) Computing (2025), now progressing through MSc
                    Computer Science (Sept 2027).
                  </p>
                </div>

                <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-soft-text)] flex items-center justify-center shrink-0">
                      <Globe2 className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-bold text-sm text-[var(--text-primary)]">
                      Next Role &amp; Focus
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {PROFILE.availability} ({PROFILE.englishLevel}), with a strong interest in
                    building practical apps with AI tools.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--text-secondary)]">
                  <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>Looking for remote, English-speaking teams</span>
                </span>
                <a
                  href="#contact"
                  className="font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
                >
                  Start a conversation
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
