#!/usr/bin/env node

import {
  normaliseCompany,
  normaliseRole,
  rolesMatch,
  findDuplicates,
} from '../src/duplicate-detection.mjs';

let passed = 0;
let failed = 0;

function assert(cond, msg) {
  if (cond) { console.log(`  PASS  ${msg}`); passed++; }
  else { console.log(`  FAIL  ${msg}`); failed++; }
}

console.log('\n--- duplicate-detection tests ---\n');

// Company normalisation (synthetic names)
assert(normaliseCompany('Wattle Corp Pty Ltd') === 'wattle corp', 'Strip Pty Ltd');
assert(normaliseCompany('Banksia Group (Australia)') === 'banksia', 'Strip Group Australia');
assert(normaliseCompany('Fern Digital Limited') === 'fern digital', 'Strip Limited');
assert(normaliseCompany('') === '', 'Empty company');

// Role normalisation
assert(normaliseRole('Business Analyst') === 'business analyst', 'Basic role normalisation');
assert(normaliseRole('Senior  BA (Remote)') === 'senior ba remote', 'Collapse whitespace');

// Fuzzy role matching
assert(rolesMatch('Business Analyst', 'Business Analyst') === true, 'Identical roles match');
assert(rolesMatch('Business Analyst', 'Business Systems Analyst') === true, 'Overlapping roles match');
assert(rolesMatch('Data Analyst', 'Sales Executive') === false, 'Unrelated roles do not match');
assert(rolesMatch('Junior Business Analyst', 'Business Analyst') === true, 'Junior variant matches');
assert(rolesMatch('', 'Analyst') === false, 'Empty role does not match');

// findDuplicates — URL dedup (synthetic data)
{
  const jobs = [
    { title: 'Business Analyst', company: 'Wattle Corp', url: 'https://example.com/job/001' },
    { title: 'Business Analyst', company: 'Wattle Corp', url: 'https://example.com/job/001' },
    { title: 'Data Analyst', company: 'Banksia Analytics', url: 'https://example.com/job/002' },
  ];
  const { unique, duplicates } = findDuplicates(jobs);
  assert(unique.length === 2, `URL dedup: ${unique.length} unique`);
  assert(duplicates.length === 1, `URL dedup: ${duplicates.length} duplicate`);
  assert(duplicates[0].reason === 'exact_url', 'Duplicate reason is exact_url');
}

// findDuplicates — company+role dedup (synthetic data)
{
  const jobs = [
    { title: 'Business Analyst', company: 'Fern Digital Pty Ltd', url: 'https://example.com/job/101' },
    { title: 'Business Systems Analyst', company: 'Fern Digital Limited', url: 'https://example.com/job/102' },
    { title: 'Data Analyst', company: 'Eucalyptus Tech', url: 'https://example.com/job/103' },
  ];
  const { unique, duplicates } = findDuplicates(jobs);
  assert(unique.length === 2, `Company+role dedup: ${unique.length} unique`);
  assert(duplicates.length === 1, `Company+role dedup: ${duplicates.length} duplicate`);
  assert(duplicates[0].reason === 'company_role_match', 'Reason is company_role_match');
}

// No duplicates
{
  const jobs = [
    { title: 'Business Analyst', company: 'Wattle Corp', url: 'https://example.com/job/201' },
    { title: 'Data Analyst', company: 'Banksia Analytics', url: 'https://example.com/job/202' },
    { title: 'Process Analyst', company: 'Gumtree Services', url: 'https://example.com/job/203' },
  ];
  const { unique, duplicates } = findDuplicates(jobs);
  assert(unique.length === 3, 'No duplicates: all unique');
  assert(duplicates.length === 0, 'No duplicates detected');
}

console.log(`\n${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
