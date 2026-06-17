#!/usr/bin/env node

import { assessWorkRights } from '../src/work-rights-rules.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- work-rights tests ---\n');

// Citizenship blockers
for (const snippet of [
  'Australian citizenship required',
  'Must be an Australian citizen',
  'Citizens only need apply',
  'Permanent residency required',
  'Must be a PR',
]) {
  const r = assessWorkRights('Business Analyst', snippet);
  assert(r.status === 'ineligible', `Ineligible: "${snippet}"`);
  assert(r.subclass485Compatible === false, `485 incompatible: "${snippet}"`);
}

// Clearance blockers
for (const snippet of [
  'Baseline security clearance',
  'NV1 clearance is mandatory',
  'NV2 required',
  'Negative Vetting Level 1',
  'Secret clearance required',
  'Top Secret clearance',
  'Defence clearance required',
  'Security clearance required',
]) {
  const r = assessWorkRights('Analyst', snippet);
  assert(r.status === 'ineligible', `Clearance blocks: "${snippet}"`);
  assert(r.subclass485Compatible === false, `485 incompatible clearance: "${snippet}"`);
}

// Ambiguous signals
{
  const r = assessWorkRights('Analyst', 'Eligibility to obtain clearance preferred.');
  assert(r.status === 'ambiguous', 'Ambiguous clearance eligibility');
  assert(r.subclass485Compatible === null, '485 compatibility unknown for ambiguous');
}

// Eligible — explicit
{
  const r = assessWorkRights('Business Analyst', 'Sponsorship offered for the right candidate.');
  assert(r.status === 'eligible', 'Sponsorship offered is eligible');
  assert(r.subclass485Compatible === true, '485 compatible with sponsorship');
}

// Eligible — no blocker
{
  const r = assessWorkRights('Data Analyst', 'Join our analytics team in Melbourne.');
  assert(r.status === 'eligible', 'No blocker detected');
  assert(r.label === 'no_blocker_detected', 'Label is no_blocker_detected');
  assert(r.subclass485Compatible === true, '485 compatible by default');
}

// Title-only (no snippet)
{
  const r = assessWorkRights('Graduate Business Analyst');
  assert(r.status === 'eligible', 'Title-only defaults to eligible');
}

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
