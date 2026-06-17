/**
 * Assessment engine — orchestrates the human-in-the-loop evaluation pipeline.
 *
 * Workflow:
 *   1. Deduplicate incoming job listings
 *   2. Assess each job against work-rights, seniority, taxonomy, and fit-score
 *   3. Flag items requiring human review
 *   4. Produce structured assessment output
 *
 * This module does not make final application decisions. Every recommendation
 * is subject to human verification before action.
 */

import { findDuplicates } from './duplicate-detection.mjs';
import { computeFitScore, FIT_SCORE_MIN } from './fit-score.mjs';

export { FIT_SCORE_MIN };

export function assessJob(job) {
  const result = computeFitScore(job);

  return {
    title: job.title,
    company: job.company,
    location: job.location,
    url: job.url || null,
    freshnessDays: job.freshnessDays ?? job.freshness_days ?? null,
    ...result,
    humanVerificationCheckpoints: buildCheckpoints(result),
  };
}

function buildCheckpoints(result) {
  const checkpoints = [];

  if (result.breakdown.workRights.status === 'ambiguous') {
    checkpoints.push({
      gate: 'work_rights',
      action: 'Verify visa eligibility with the employer before applying.',
    });
  }

  if (result.breakdown.liveness?.status === 'unverified' || result.breakdown.liveness?.status === 'uncertain') {
    checkpoints.push({
      gate: 'liveness',
      action: 'Confirm the position is still open before investing time in application.',
    });
  }

  if (result.breakdown.taxonomy.status === 'partial') {
    checkpoints.push({
      gate: 'relevance',
      action: 'Review the full job description to confirm role alignment.',
    });
  }

  if (result.breakdown.location.status === 'partial') {
    checkpoints.push({
      gate: 'location',
      action: 'Confirm the role is based in Australia or accepts remote-within-AU.',
    });
  }

  if (result.recommendation === 'apply') {
    checkpoints.push({
      gate: 'final_review',
      action: 'Read the complete job description and confirm fit before submitting.',
    });
  }

  return checkpoints;
}

export function assessBatch(jobs) {
  const { unique, duplicates } = findDuplicates(jobs);

  const assessments = unique.map((job) => assessJob(job));

  assessments.sort((a, b) => b.fitScore - a.fitScore);

  const apply = assessments.filter((a) => a.recommendation === 'apply');
  const review = assessments.filter((a) => a.recommendation === 'review');
  const maybe = assessments.filter((a) => a.recommendation === 'maybe');
  const skip = assessments.filter((a) => a.recommendation === 'skip');

  return {
    summary: {
      totalReceived: jobs.length,
      duplicatesRemoved: duplicates.length,
      assessed: assessments.length,
      apply: apply.length,
      review: review.length,
      maybe: maybe.length,
      skip: skip.length,
      minimumScore: FIT_SCORE_MIN,
    },
    assessments,
    duplicates: duplicates.map((d) => ({
      title: d.job.title,
      company: d.job.company,
      reason: d.reason,
      duplicateOfTitle: d.duplicateOf.title,
    })),
    categories: { apply, review, maybe, skip },
  };
}
