#!/usr/bin/env node

import {
  matchRoleTaxonomy,
  assessUnrelatedRole,
  computeKeywordBoosts,
  TIER1_ROLES,
  TIER2_ROLES,
  TIER3_ROLES,
  ALL_ROLES,
} from '../src/role-taxonomy.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- role taxonomy tests ---\n');

// Tier 1 matches
for (const title of [
  'Business Analyst', 'ICT Business Analyst', 'Business Systems Analyst',
  'AI Business Analyst', 'GenAI Business Analyst', 'Process Analyst',
  'PMO Analyst', 'Automation Analyst',
]) {
  const r = matchRoleTaxonomy(title);
  assert(r.status === 'match' && r.tier === 1, `Tier 1: ${title}`);
}

// Tier 2 with context
{
  const r = matchRoleTaxonomy('Change Analyst', 'Support business transformation program.');
  assert(r.status === 'match' && r.tier === 2, 'Tier 2 with context: Change Analyst');
}

// Tier 2 match — Strategy Analyst with context
{
  const r = matchRoleTaxonomy('Strategy Analyst', 'Enterprise strategy and digital transformation.');
  assert(r.status === 'match' && r.tier === 2, 'Tier 2: Strategy Analyst with context');
}

// Tier 3
{
  const r = matchRoleTaxonomy('Data Analyst');
  assert(r.status === 'match' && r.tier === 3, 'Tier 3: Data Analyst');
}

// Tier 3 commercial context
{
  const r = matchRoleTaxonomy('Commercial Analyst', 'Revenue and pricing analysis for business.');
  assert(r.status === 'match' && r.tier === 3, 'Tier 3 with context: Commercial Analyst');
}

// Tier 3 risk — reject investment banking
{
  const r = matchRoleTaxonomy('Risk Analyst', 'Equity research and investment banking.');
  assert(r.status === 'reject', 'Tier 3 risk rejects investment banking');
}

// Unrelated roles
for (const title of ['Test Analyst', 'QA Analyst', 'Sales Executive', 'Accountant']) {
  const r = assessUnrelatedRole(title);
  assert(r.status === 'reject', `Unrelated rejected: ${title}`);
}

// Senior seniority filter
{
  const r = matchRoleTaxonomy('Senior Business Analyst');
  assert(r.status === 'none', 'Senior title excluded from taxonomy');
}

// Keyword boosts
{
  const b = computeKeywordBoosts('Business Analyst', 'GenAI and Microsoft Copilot adoption.');
  assert(b.aiBoost > 0, 'AI keyword boost detected');
  assert(b.aiHits.length > 0, 'AI keyword hits populated');
}
{
  const b = computeKeywordBoosts('Analyst', 'Digital transformation program.');
  assert(b.transformationBoost > 0, 'Transformation keyword boost detected');
}

// Taxonomy counts
assert(TIER1_ROLES.length >= 18, `Tier 1 has ${TIER1_ROLES.length} entries`);
assert(TIER2_ROLES.length >= 12, `Tier 2 has ${TIER2_ROLES.length} entries`);
assert(TIER3_ROLES.length >= 13, `Tier 3 has ${TIER3_ROLES.length} entries`);
assert(ALL_ROLES.length === TIER1_ROLES.length + TIER2_ROLES.length + TIER3_ROLES.length, 'ALL_ROLES is union');

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
