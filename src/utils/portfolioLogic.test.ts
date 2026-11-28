import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILLS } from '../data/portfolioData';
import {
  filterProjects,
  filterSkills,
  groupSkillsByCategory,
  hasRealUrl,
  hasValidationErrors,
  isPlaceholderFormspreeEndpoint,
  normalizeColorMode,
  normalizePalette,
  validateContactForm,
} from './portfolioLogic';

test('filterProjects returns all projects or filters accurately by category', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 6);
  assert.equal(filterProjects(PROJECTS, 'client').length, 2);
  assert.equal(filterProjects(PROJECTS, 'academic').length, 3);
  assert.equal(filterProjects(PROJECTS, 'personal').length, 1);
});

test('filterSkills and groupSkillsByCategory partition all 16 skills cleanly', () => {
  const grouped = groupSkillsByCategory(SKILLS);
  assert.equal(grouped.Frontend.length, 5);
  assert.equal(grouped.Backend.length, 5);
  assert.equal(grouped['Cloud & Tools'].length, 6);
  assert.equal(filterSkills(SKILLS, 'all').length, 16);
  assert.equal(filterSkills(SKILLS, 'Frontend').length, 5);
});

test('hasRealUrl rejects empty, hash, and placeholder links', () => {
  assert.equal(hasRealUrl(undefined), false);
  assert.equal(hasRealUrl('#'), false);
  assert.equal(hasRealUrl('[ADD LINK]'), false);
  assert.equal(hasRealUrl('https://arbitra.asia'), true);
});

test('validateContactForm enforces name, email, and message rules', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad', message: 'hi' });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Recruiter',
    email: 'hiring@company.com',
    message: 'Would love to discuss a remote React role.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('isPlaceholderFormspreeEndpoint detects unconfigured placeholder', () => {
  assert.equal(
    isPlaceholderFormspreeEndpoint('https://formspree.io/f/[ADD_FORMSPREE_ID]'),
    true
  );
  assert.equal(
    isPlaceholderFormspreeEndpoint('https://formspree.io/f/xyz12345'),
    false
  );
});

test('normalizeColorMode and normalizePalette return safe defaults', () => {
  assert.equal(normalizeColorMode('dark'), 'dark');
  assert.equal(normalizeColorMode('invalid'), 'light');
  assert.equal(normalizePalette('coral'), 'coral');
  assert.equal(normalizePalette(null), 'lavender');
});
