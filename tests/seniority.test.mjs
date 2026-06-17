#!/usr/bin/env node

import { assessSeniority } from '../src/seniority-rules.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- seniority tests ---\n');

// Senior titles rejected
for (const title of [
  'Senior Business Analyst',
  'Lead Data Analyst',
  'Principal Analyst',
  'Director of Analytics',
  'Head of Transformation',
  'Project Manager',
  'Scrum Master',
  'Enterprise Architect',
  'Data Scientist',
  'Software Engineer',
]) {
  const r = assessSeniority(title);
  assert(r.status === 'reject', `Rejected: ${title}`);
}

// Experience-year patterns
for (const title of [
  'Business Analyst 5+ years',
  'Analyst (7+ years experience)',
  'Data Analyst 10 years',
]) {
  const r = assessSeniority(title);
  assert(r.status === 'reject', `Rejected years: ${title}`);
}

// Early career accepted
for (const title of [
  'Junior Business Analyst',
  'Graduate Data Analyst',
  'Associate Analyst',
]) {
  const r = assessSeniority(title);
  assert(r.status === 'accept', `Accepted: ${title}`);
}

// Graduate programme signal
{
  const r = assessSeniority('Business Analyst', 'Graduate Program 2026 intake.');
  assert(r.status === 'accept', 'Graduate Program in snippet accepted');
  assert(r.label === 'graduate_program', 'Label is graduate_program');
}

// Neutral analyst
{
  const r = assessSeniority('Business Analyst');
  assert(r.status === 'neutral', 'Plain Business Analyst is neutral');
  assert(r.label === 'neutral_analyst', 'Label is neutral_analyst');
}

// Entry level in snippet
{
  const r = assessSeniority('Analyst', 'Entry level position in our Sydney office.');
  assert(r.status === 'accept', 'Entry level in snippet accepted');
}

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
