#!/usr/bin/env node

import { computeFitScore, assessLocation, assessFreshness, FIT_SCORE_MIN } from '../src/fit-score.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- fit-score tests ---\n');

// Strong candidate — all signals positive (synthetic)
{
  const job = {
    title: 'Junior Business Analyst',
    company: 'Wattle Corp',
    location: 'Sydney NSW',
    snippet: 'Entry level business analyst supporting digital transformation.',
    freshnessDays: 3,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.fitScore >= FIT_SCORE_MIN, `Strong candidate passes (${r.fitScore})`);
  assert(r.pass === true, 'pass is true');
  assert(r.hardReject === false, 'not hard rejected');
  assert(r.recommendation === 'apply' || r.recommendation === 'review', `Recommendation: ${r.recommendation}`);
}

// Hard reject — senior title
{
  const job = {
    title: 'Senior Business Analyst',
    company: 'Wattle Corp',
    location: 'Melbourne VIC',
    snippet: 'Lead a team of analysts.',
    freshnessDays: 2,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.fitScore === 0, 'Senior title scores 0');
  assert(r.hardReject === true, 'Senior title hard rejected');
  assert(r.recommendation === 'skip', 'Recommendation is skip');
}

// Hard reject — citizenship required
{
  const job = {
    title: 'Business Analyst',
    company: 'Gumtree Services',
    location: 'Canberra ACT',
    snippet: 'Australian citizenship required. Baseline clearance.',
    freshnessDays: 5,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.hardReject === true, 'Citizenship requirement hard rejects');
  assert(r.fitScore === 0, 'Citizenship rejection scores 0');
}

// Hard reject — overseas location
{
  const job = {
    title: 'Business Analyst',
    company: 'Global Consulting Ltd',
    location: 'London, United Kingdom',
    snippet: 'Join our London office.',
    freshnessDays: 1,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.hardReject === true, 'Overseas location hard rejects');
}

// Hard reject — stale posting
{
  const job = {
    title: 'Data Analyst',
    company: 'Banksia Analytics',
    location: 'Brisbane QLD',
    snippet: 'Great opportunity for analysts.',
    freshnessDays: 20,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.hardReject === true, 'Stale posting (20 days) hard rejects');
}

// AI keyword boost raises score
{
  const job = {
    title: 'Business Analyst',
    company: 'Fern Digital',
    location: 'Melbourne VIC',
    snippet: 'Support GenAI and Microsoft Copilot adoption across the business.',
    freshnessDays: 4,
    livenessStatus: 'open',
  };
  const r = computeFitScore(job);
  assert(r.fitScore >= FIT_SCORE_MIN, `AI-boosted score passes (${r.fitScore})`);
  assert(r.breakdown.boosts.aiBoost > 0, 'AI boost applied');
}

// Human review flagged for unverified liveness
{
  const job = {
    title: 'Graduate Business Analyst',
    company: 'Eucalyptus Tech',
    location: 'Sydney NSW',
    snippet: 'Graduate program for business analysis stream.',
    freshnessDays: 2,
    livenessStatus: 'unverified',
  };
  const r = computeFitScore(job);
  assert(r.humanReviewRequired === true, 'Unverified liveness requires human review');
}

// Location assessment
assert(assessLocation('Sydney NSW').status === 'full', 'Sydney is full');
assert(assessLocation('London UK').status === 'reject', 'London is rejected');
assert(assessLocation('').status === 'partial', 'Empty location is partial');

// Freshness assessment
assert(assessFreshness(3).status === 'full', '3 days is full');
assert(assessFreshness(10).status === 'partial', '10 days is partial');
assert(assessFreshness(15).status === 'reject', '15 days is rejected');
assert(assessFreshness(null).status === 'reject', 'null freshness is rejected');

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
