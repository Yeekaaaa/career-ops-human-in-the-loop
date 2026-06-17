// Portions adapted from career-ops by Santiago Fernández de Valderrama (MIT).
// See THIRD_PARTY_NOTICES.md for the full licence text.

/**
 * Transparent fit-score framework (0–100 scale).
 *
 * Components:
 *   Freshness          25 pts
 *   Location           20 pts
 *   Seniority          20 pts
 *   Relevance          20 pts
 *   Liveness           15 pts
 *   Graduate bonus     +5
 *   AI keyword boost   +8 max
 *   Transformation     +7 max
 *
 * Minimum passing score: 65
 */

import { matchRoleTaxonomy, computeKeywordBoosts } from './role-taxonomy.mjs';
import { assessWorkRights } from './work-rights-rules.mjs';
import { assessSeniority } from './seniority-rules.mjs';

export const FIT_SCORE_MIN = 65;

const AU_LOCATIONS = [
  'sydney', 'melbourne', 'brisbane', 'canberra', 'adelaide', 'perth',
  'hobart', 'darwin', 'gold coast', 'newcastle', 'wollongong',
  'nsw', 'vic', 'qld', 'act', 'wa', 'sa', 'tas', 'nt',
  'new south wales', 'victoria', 'queensland', 'western australia',
  'south australia', 'australia', 'national', 'hybrid', 'regional',
];

const OVERSEAS_PATTERNS = [
  /\b(united kingdom|uk\b|london|england|scotland)\b/i,
  /\b(united states|usa\b|\bus\b|new york|san francisco|california)\b/i,
  /\b(singapore|india|philippines|malaysia|hong kong|china|japan|canada|ireland|germany|france|netherlands|new zealand)\b/i,
];

export function assessLocation(location) {
  const loc = (location || '').toLowerCase();
  if (!loc.trim()) return { status: 'partial', label: 'location_unclear', points: 10 };
  if (OVERSEAS_PATTERNS.some((re) => re.test(loc))) return { status: 'reject', label: 'outside_australia', points: 0 };
  if (AU_LOCATIONS.some((c) => loc.includes(c))) return { status: 'full', label: 'australia_confirmed', points: 20 };
  if (/\bremote\b/i.test(loc) && !/\baustralia\b/i.test(loc)) return { status: 'reject', label: 'remote_not_au', points: 0 };
  return { status: 'partial', label: 'location_unclear', points: 10 };
}

export function assessFreshness(daysOld) {
  if (daysOld === null || daysOld === undefined) {
    return { status: 'reject', label: 'missing_date', points: 0 };
  }
  if (daysOld <= 7) return { status: 'full', label: 'within_7_days', points: 25 };
  if (daysOld <= 14) return { status: 'partial', label: 'within_14_days', points: 12 };
  return { status: 'reject', label: 'stale_over_14_days', points: 0 };
}

export function computeFitScore(job) {
  const freshness = assessFreshness(job.freshnessDays ?? job.freshness_days ?? null);
  const location = assessLocation(job.location);
  const seniority = assessSeniority(job.title, job.snippet);
  const workRights = assessWorkRights(job.title, job.snippet);
  const taxonomy = matchRoleTaxonomy(job.title, job.snippet);
  const boosts = computeKeywordBoosts(job.title, job.snippet);

  const hardReject =
    freshness.status === 'reject' ||
    location.status === 'reject' ||
    seniority.status === 'reject' ||
    workRights.status === 'ineligible' ||
    taxonomy.status === 'reject';

  if (hardReject) {
    return {
      fitScore: 0,
      pass: false,
      hardReject: true,
      breakdown: { freshness, location, seniority, workRights, taxonomy, boosts },
      recommendation: 'skip',
      humanReviewRequired: false,
    };
  }

  let score = 0;

  score += freshness.points;
  score += location.points;

  if (seniority.status === 'accept') score += 20;
  else if (seniority.status === 'neutral') score += 12;

  let relevancePoints = 10;
  if (taxonomy.status === 'match') {
    if (taxonomy.tier === 1) relevancePoints = 20;
    else if (taxonomy.tier === 2) relevancePoints = 17;
    else if (taxonomy.tier === 3) relevancePoints = 15;
  }
  score += relevancePoints;

  if (seniority.label === 'graduate_program') score += 5;

  score += boosts.aiBoost + boosts.transformationBoost;

  const liveness = job.livenessStatus || 'unverified';
  let livenessPoints = 0;
  if (liveness === 'open' || liveness === 'confirmed') livenessPoints = 15;
  else if (liveness === 'probable_open') livenessPoints = 13;
  else if (liveness === 'uncertain' || liveness === 'unverified') livenessPoints = 7;

  score += livenessPoints;
  score = Math.max(0, Math.min(100, score));

  const pass = score >= FIT_SCORE_MIN;
  const humanReviewRequired =
    workRights.status === 'ambiguous' ||
    liveness === 'uncertain' ||
    liveness === 'unverified' ||
    taxonomy.status === 'partial';

  let recommendation = 'skip';
  if (pass && !humanReviewRequired) recommendation = 'apply';
  else if (pass && humanReviewRequired) recommendation = 'review';
  else if (score >= 50) recommendation = 'maybe';

  return {
    fitScore: score,
    pass,
    hardReject: false,
    breakdown: {
      freshness,
      location,
      seniority,
      workRights,
      taxonomy,
      boosts,
      liveness: { status: liveness, points: livenessPoints },
      relevancePoints,
    },
    recommendation,
    humanReviewRequired,
  };
}
