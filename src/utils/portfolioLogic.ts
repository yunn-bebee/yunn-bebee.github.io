import type {
  ProjectCategory,
  ProjectItem,
  SkillGroup,
  SkillItem,
} from '../data/portfolioData';

export type ColorMode = 'light' | 'dark';
export type PaletteId = 'lavender' | 'coral';
export type ProjectFilter = 'all' | ProjectCategory;
export type SkillFilter = 'all' | SkillGroup;

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function filterProjects(
  projects: readonly ProjectItem[],
  filter: ProjectFilter
): ProjectItem[] {
  if (filter === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === filter);
}

export function filterSkills(
  skills: readonly SkillItem[],
  group: SkillFilter
): SkillItem[] {
  if (group === 'all') {
    return [...skills];
  }
  return skills.filter((skill) => skill.group === group);
}

export function groupSkillsByCategory(
  skills: readonly SkillItem[]
): Record<SkillGroup, SkillItem[]> {
  return {
    Frontend: skills.filter((s) => s.group === 'Frontend'),
    Backend: skills.filter((s) => s.group === 'Backend'),
    'Cloud & Tools': skills.filter((s) => s.group === 'Cloud & Tools'),
  };
}

export function hasRealUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.includes('[ADD')) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
}

export function isPlaceholderFormspreeEndpoint(endpoint: string): boolean {
  return !endpoint || endpoint.includes('[ADD_FORMSPREE_ID]');
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  input: ContactFormInput
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (message.length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: ContactValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function normalizeColorMode(value: string | null): ColorMode {
  return value === 'dark' ? 'dark' : 'light';
}

export function normalizePalette(value: string | null): PaletteId {
  return value === 'coral' ? 'coral' : 'lavender';
}
