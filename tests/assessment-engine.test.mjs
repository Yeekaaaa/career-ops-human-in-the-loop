#!/usr/bin/env node

import { assessJob, assessBatch, FIT_SCORE_MIN } from '../src/assessment-engine.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- assessment-engine tests ---\n');

// Single job assessment — strong match (synthetic)
{
  const result = assessJob({
    title: 'Graduate Business Analyst',
    company: 'Wattle Corp',
    location: 'Sydney NSW',
    snippet: 'Graduate program for business analysis stream. Entry level.',
    freshnessDays: 2,
    livenessStatus: 'open',
    url: 'https://example.com/job/synth-001',
  });
  assert(result.fitScore >= FIT_SCORE_MIN, `Strong match passes (${result.fitScore})`);
  assert(result.pass === true, 'pass is true');
  assert(result.title === 'Graduate Business Analyst', 'Title preserved');
  assert(result.company === 'Wattle Corp', 'Company preserved');
  assert(Array.isArray(result.humanVerificationCheckpoints), 'Checkpoints array present');
}

// Single job — hard reject
{
  const result = assessJob({
    title: 'Senior Data Analyst',
    company: 'Banksia Analytics',
    location: 'Melbourne VIC',
    snippet: 'Lead a team of analysts.',
    freshnessDays: 1,
    livenessStatus: 'open',
  });
  assert(result.fitScore === 0, 'Senior role scores 0');
  assert(result.hardReject === true, 'Hard rejected');
  assert(result.recommendation === 'skip', 'Recommendation is skip');
}

// Human review checkpoint — ambiguous work rights
{
  const result = assessJob({
    title: 'Business Analyst',
    company: 'Gumtree Services',
    location: 'Canberra ACT',
    snippet: 'Eligibility to obtain clearance preferred. Right to work in Australia.',
    freshnessDays: 4,
    livenessStatus: 'open',
  });
  assert(result.humanReviewRequired === true, 'Ambiguous work rights flagged for review');
  const workRightsGate = result.humanVerificationCheckpoints.find((c) => c.gate === 'work_rights');
  assert(workRightsGate !== undefined, 'Work-rights checkpoint present');
}

// Batch assessment with duplicates (synthetic data)
{
  const jobs = [
    {
      title: 'Business Analyst',
      company: 'Wattle Corp Pty Ltd',
      location: 'Sydney NSW',
      snippet: 'Junior business analyst for digital transformation.',
      freshnessDays: 3,
      livenessStatus: 'open',
      url: 'https://example.com/job/batch-001',
    },
    {
      title: 'Business Systems Analyst',
      company: 'Wattle Corp Limited',
      location: 'Sydney NSW',
      snippet: 'Business systems analyst supporting change.',
      freshnessDays: 5,
      livenessStatus: 'open',
      url: 'https://example.com/job/batch-002',
    },
    {
      title: 'Data Analyst',
      company: 'Eucalyptus Tech',
      location: 'Melbourne VIC',
      snippet: 'Graduate data analyst in our analytics team.',
      freshnessDays: 1,
      livenessStatus: 'open',
      url: 'https://example.com/job/batch-003',
    },
    {
      title: 'Senior Director of AI',
      company: 'Fern Digital',
      location: 'Brisbane QLD',
      snippet: '15+ years experience required.',
      freshnessDays: 2,
      livenessStatus: 'open',
      url: 'https://example.com/job/batch-004',
    },
  ];

  const batch = assessBatch(jobs);

  assert(batch.summary.totalReceived === 4, 'Total received is 4');
  assert(batch.summary.duplicatesRemoved === 1, 'One duplicate removed');
  assert(batch.summary.assessed === 3, 'Three assessed');
  assert(batch.summary.skip >= 1, 'At least one skip');
  assert(batch.assessments.length === 3, 'Three assessment results');
  assert(batch.duplicates.length === 1, 'One duplicate record');

  // Sorted by fitScore descending
  for (let i = 1; i < batch.assessments.length; i++) {
    assert(batch.assessments[i - 1].fitScore >= batch.assessments[i].fitScore, 'Sorted by fitScore desc');
  }

  // Categories sum to total
  const catSum = batch.categories.apply.length + batch.categories.review.length +
    batch.categories.maybe.length + batch.categories.skip.length;
  assert(catSum === batch.summary.assessed, 'Categories sum to assessed count');
}

// Empty batch
{
  const batch = assessBatch([]);
  assert(batch.summary.totalReceived === 0, 'Empty batch: 0 received');
  assert(batch.assessments.length === 0, 'Empty batch: no assessments');
}

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
