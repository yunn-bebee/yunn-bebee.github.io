import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Code, Globe, Palette } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { hasRealUrl } from '../utils/portfolioLogic';

const CERT_ICONS = [Award, Palette, Code, Globe];

export function CertificatesSection() {
  return (
    <section id="certificates" className="relative z-10 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
            Verified Qualifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Certificates &amp; Credentials
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CERTIFICATES.map((cert, idx) => {
            const Icon = CERT_ICONS[idx % CERT_ICONS.length];
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] p-6 flex flex-col justify-between gap-5 transition-colors"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-soft-text)] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-extrabold text-[var(--text-primary)] mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-semibold text-[var(--accent-primary)] mb-3">
                    {cert.issuer}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {cert.note}
                  </p>
                </div>

                {hasRealUrl(cert.verificationUrl) ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)] hover:underline underline-offset-4"
                  >
                    <span>View credential</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Credential URL: [ADD LINK]
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
