import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, CalendarDays, FileSpreadsheet, MessageSquare } from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolioData';
import { filterProjects, type ProjectFilter } from '../utils/portfolioLogic';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client & Studio' },
  { id: 'academic', label: 'Academic' },
  { id: 'personal', label: 'Personal' },
];

const PLACEHOLDER_VISUALS: Record<
  string,
  { gradient: string; icon: typeof BookOpen; miniLabel: string }
> = {
  'church-library': {
    gradient: 'from-purple-500/20 via-fuchsia-400/15 to-pink-500/20',
    icon: BookOpen,
    miniLabel: 'Excel-backed PWA Catalog',
  },
  libiverse: {
    gradient: 'from-indigo-500/20 via-purple-400/15 to-sky-500/20',
    icon: MessageSquare,
    miniLabel: 'Forums · Blogs · Threads',
  },
  'ramadan-eid-trackers': {
    gradient: 'from-teal-500/20 via-emerald-400/15 to-purple-500/20',
    icon: CalendarDays,
    miniLabel: 'Query-Param Tracker & Wishes',
  },
  'clinic-patient-tracker': {
    gradient: 'from-rose-500/20 via-pink-400/15 to-orange-400/20',
    icon: FileSpreadsheet,
    miniLabel: 'Service & Ultrasound Logs',
  },
};

function ProjectPreview({ project }: { project: ProjectItem }) {
  const [imgError, setImgError] = useState(false);

  if (project.screenshot && !imgError) {
    return (
      <img
        src={project.screenshot}
        alt={project.screenshotAlt || `${project.title} preview`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    );
  }

  const art = PLACEHOLDER_VISUALS[project.id] || {
    gradient: 'from-purple-500/20 to-pink-500/20',
    icon: BookOpen,
    miniLabel: project.windowFile,
  };
  const Icon = art.icon;

  return (
    <div
      className={`w-full h-full relative bg-gradient-to-br ${art.gradient} p-5 flex flex-col items-center justify-center text-center select-none`}
    >
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface-solid)]/85 backdrop-blur-md px-5 py-4 shadow-sm flex flex-col items-center gap-2 max-w-[240px]">
        <div className="w-10 h-10 rounded-xl brand-gradient text-[var(--accent-fg)] flex items-center justify-center shadow-sm">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          {art.miniLabel}
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          [ADD SCREENSHOT]
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const visibleProjects = filterProjects(PROJECTS, activeFilter);

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-primary)] mb-2">
            My Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Featured Projects
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] mt-3">
            Client deliveries, academic capstones, and creative web builds. Open any
            window for the full Problem, Solution, Stack, and Result breakdown.
          </p>
        </div>

        {/* Gradient Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Filter projects by type"
            className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            {PROJECT_FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-[var(--accent-fg)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-bg"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-xl brand-gradient shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Window-Style Rounded-3xl Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -5 }}
              className="group glass-card rounded-3xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] overflow-hidden flex flex-col transition-colors duration-200"
            >
              {/* Window Header */}
              <div className="px-5 py-3 bg-[var(--bg-surface-muted)]/70 border-b border-[var(--border-subtle)] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span aria-hidden="true" className="inline-flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85" />
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[var(--text-secondary)] truncate">
                    {project.windowFile}
                  </span>
                </div>
              </div>

              {/* Screenshot / Illustrated Placeholder */}
              <div className="aspect-[2/1] w-full border-b border-[var(--border-subtle)] overflow-hidden bg-[var(--bg-surface-muted)]">
                <ProjectPreview project={project} />
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col">
                <p className="font-mono text-xs font-semibold text-[var(--accent-primary)] mb-2">
                  {project.statusBadge}
                </p>

                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2 group-hover:text-[var(--accent-primary)] transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">
                  {project.description}
                </p>

                <p className="font-mono text-xs text-[var(--text-muted)] mb-5 mt-auto">
                  {project.tech.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Read case study for ${project.title}`}
                  className="w-full py-2.5 px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)]/70 hover:bg-[var(--accent-primary)] hover:text-[var(--accent-fg)] hover:border-transparent text-xs font-semibold text-[var(--text-primary)] transition-colors duration-150 inline-flex items-center justify-between"
                >
                  <span>Explore Case Study</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--text-secondary)]">
          <span>More repositories and code experiments are available on GitHub.</span>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent-primary)] hover:underline underline-offset-4"
          >
            <span>github.com/yunn-bebee</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
