import assert from 'node:assert/strict';
import test from 'node:test';
import { EXPERIENCES, PROJECTS } from '../data/portfolioData';
import {
  buildMailtoUrl,
  filterExperiences,
  filterProjects,
  getExperienceCounts,
  validateInquiryForm,
} from './portfolioLogic';

test('filterExperiences separates industry/tech and leadership roles accurately', () => {
  const all = filterExperiences(EXPERIENCES, 'all');
  const industry = filterExperiences(EXPERIENCES, 'industry');
  const leadership = filterExperiences(EXPERIENCES, 'leadership');
  const counts = getExperienceCounts(EXPERIENCES);

  assert.equal(all.length, 6);
  assert.equal(industry.length, 2);
  assert.equal(leadership.length, 4);
  assert.deepEqual(counts, { all: 6, industry: 2, leadership: 4 });
  assert.ok(industry.some((r) => r.organization.includes('Konica Minolta')));
  assert.ok(leadership.some((r) => r.organization.includes('Tennis Club')));
});

test('filterProjects supports category filtering and case-insensitive keyword search', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 4);
  assert.equal(filterProjects(PROJECTS, 'engineering').length, 1);
  assert.equal(filterProjects(PROJECTS, 'sustainability').length, 1);
  assert.equal(filterProjects(PROJECTS, 'logistics').length, 1);
  assert.equal(filterProjects(PROJECTS, 'tech').length, 1);

  const solidworksMatch = filterProjects(PROJECTS, 'all', 'solidworks');
  assert.equal(solidworksMatch.length, 1);
  assert.equal(solidworksMatch[0].id, 'tbwc-prototype');

  const noMatch = filterProjects(PROJECTS, 'logistics', 'beer');
  assert.equal(noMatch.length, 0);
});

test('validateInquiryForm catches missing or malformed fields without false positives', () => {
  const emptyResult = validateInquiryForm({
    name: '',
    email: 'invalid-email',
    topic: 'Internship',
    message: 'Hi',
  });
  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const validResult = validateInquiryForm({
    name: 'Minh Anh',
    email: 'minh.anh@example.com',
    topic: 'Supply Chain Role',
    message: 'We would love to discuss a graduate logistics opportunity with you.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildMailtoUrl encodes recipient, subject, and sender details safely', () => {
  const url = buildMailtoUrl('truc.nguyen.30062004@gmail.com', {
    name: 'Linh Pham',
    email: 'linh@company.vn',
    topic: 'Supply Chain Internship',
    message: 'Hello Truc, let us connect next week.',
  });

  assert.ok(url.startsWith('mailto:truc.nguyen.30062004@gmail.com?'));
  assert.ok(url.includes('Supply+Chain+Internship'));
  assert.ok(url.includes('linh%40company.vn'));
});
