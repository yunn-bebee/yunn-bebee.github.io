import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  hasValidationErrors,
  isPlaceholderFormspreeEndpoint,
  validateContactForm,
  type ContactValidationErrors,
} from '../utils/portfolioLogic';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'placeholder' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateContactForm({ name, email, message });
    setErrors(validationErrors);

    if (hasValidationErrors(validationErrors)) {
      return;
    }

    if (isPlaceholderFormspreeEndpoint(PROFILE.formspreeEndpoint)) {
      setSubmitState('placeholder');
      return;
    }

    setSubmitState('submitting');
    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setSubmitState('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setSubmitState('error');
      }
    } catch {
      setSubmitState('error');
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-24 bg-[var(--bg-tint)]/70 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Let’s Create Together
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            {PROFILE.availability}. {PROFILE.aiInterest}.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
        >
          {/* Left: Formspree-ready Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-3xl border border-[var(--border-subtle)] overflow-hidden h-full flex flex-col"
            >
              <div className="px-6 py-3.5 bg-[var(--bg-surface-muted)]/70 border-b border-[var(--border-subtle)] flex items-center gap-3">
                <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                </span>
                <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                  send_message.form
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-5 flex-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Share details about the role, team, or project..."
                    className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-y"
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitState === 'sent' && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] text-xs font-medium text-[var(--accent-soft-text)]"
                  >
                    Message sent successfully. Thank you for reaching out.
                  </div>
                )}

                {submitState === 'placeholder' && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface-muted)] text-xs text-[var(--text-secondary)] leading-relaxed"
                  >
                    Form endpoint is currently set to the placeholder{' '}
                    <code className="font-mono">[ADD_FORMSPREE_ID]</code>. Your message
                    passed validation. Please email{' '}
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-semibold text-[var(--accent-primary)] underline underline-offset-2"
                    >
                      {PROFILE.email}
                    </a>{' '}
                    directly or add your Formspree ID in{' '}
                    <code className="font-mono">src/data/portfolioData.ts</code>.
                  </div>
                )}

                {submitState === 'error' && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/30 text-xs text-red-700 dark:text-red-300"
                  >
                    Could not submit right now. Please email {PROFILE.email} directly.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-semibold brand-gradient text-[var(--accent-fg)] shadow-lg hover:opacity-95 transition-opacity disabled:opacity-60"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submitState === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Links Card (NO phone number) */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl border border-[var(--border-subtle)] p-7 sm:p-8 h-full flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[var(--text-primary)] mb-1.5">
                    Direct Links
                  </h3>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                    Reach out via email or explore my code and professional profile.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        Email
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        {PROFILE.email}
                      </span>
                    </div>
                    <Mail className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        GitHub
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        github.com/yunn-bebee
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        LinkedIn
                      </span>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">
                        Yunn Thu Thu
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)]">
                <span className="block text-xs text-[var(--text-muted)] mb-1">
                  Location &amp; English
                </span>
                <p className="text-sm font-semibold text-[var(--accent-primary)]">
                  {PROFILE.location} · {PROFILE.englishLevel}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
