import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Code2, Server } from 'lucide-react';
import { SKILLS, type SkillGroup } from '../data/portfolioData';
import { groupSkillsByCategory, type SkillFilter } from '../utils/portfolioLogic';

const SKILL_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'Frontend', label: 'Frontend' },
  { id: 'Backend', label: 'Backend' },
  { id: 'Cloud & Tools', label: 'Cloud & Tools' },
];

const GROUP_ORDER: SkillGroup[] = ['Frontend', 'Backend', 'Cloud & Tools'];

const GROUP_META: Record<
  SkillGroup,
  { icon: typeof Code2; accentClass: string; subtitle: string }
> = {
  Frontend: {
    icon: Code2,
    accentClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-300',
    subtitle: 'Interfaces, state, and responsive styling',
  },
  Backend: {
    icon: Server,
    accentClass: 'bg-pink-500/10 text-pink-600 dark:text-pink-300',
    subtitle: 'APIs, server logic, and relational data',
  },
  'Cloud & Tools': {
    icon: Cloud,
    accentClass: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300',
    subtitle: 'Deployment, design handoff, and mobile',
  },
};

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<SkillFilter>('all');
  const grouped = groupSkillsByCategory(SKILLS);
  const visibleGroups =
    selectedGroup === 'all' ? GROUP_ORDER : GROUP_ORDER.filter((g) => g === selectedGroup);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="max-w-2xl mx-auto text-center mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
              Technical Expertise
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
              Skills &amp; Tools
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
              Grouped across frontend, backend, and cloud/workflow tools I use in client,
              academic, and studio builds.
            </p>
          </div>

          {/* Gradient Segmented Filter */}
          <div className="flex justify-center mb-12">
            <div
              role="tablist"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            >
              {SKILL_TABS.map((tab) => {
                const active = selectedGroup === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedGroup(tab.id)}
                    className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'text-[var(--accent-fg)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="skills-tab-bg"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-xl brand-gradient shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`grid gap-6 ${
              visibleGroups.length === 1
                ? 'grid-cols-1 max-w-xl mx-auto'
                : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {visibleGroups.map((groupName, groupIdx) => {
              const items = grouped[groupName];
              const meta = GROUP_META[groupName];
              const Icon = meta.icon;
              return (
                <motion.div
                  key={groupName}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.4,
                    delay: groupIdx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="glass-card rounded-3xl border border-[var(--border-subtle)] p-6 transition-colors hover:border-[var(--border-strong)]"
                >
                  <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${meta.accentClass}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-bold text-base text-[var(--text-primary)]">
                          {groupName}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)]">{meta.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {items.map((skill) => (
                      <li
                        key={skill.name}
                        className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-canvas)]/75 border border-[var(--border-subtle)] flex items-center justify-between gap-3 text-sm"
                      >
                        <span className="font-semibold text-[var(--text-primary)]">
                          {skill.name}
                        </span>
                        {skill.note && (
                          <span className="font-mono text-[11px] text-[var(--text-muted)]">
                            {skill.note}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
