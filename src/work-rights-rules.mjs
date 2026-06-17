// Portions adapted from career-ops by Santiago Fernández de Valderrama (MIT).
// See THIRD_PARTY_NOTICES.md for the full licence text.

/**
 * Australian work-rights assessment for graduate visa (subclass 485) holders.
 *
 * Evaluates whether a job posting contains signals that would block a
 * temporary graduate visa holder from applying. Checks for citizenship
 * requirements, permanent residency requirements, and security clearance
 * obligations.
 */

const CITIZENSHIP_BLOCKERS = [
  /australian citizen(ship)? (required|only)/i,
  /must be (an )?australian citizen/i,
  /citizens? only/i,
  /citizenship required/i,
  /permanent residen(t|cy) required/i,
  /must be (a )?PR\b/i,
];

const CLEARANCE_BLOCKERS = [
  /baseline (security )?clearance/i,
  /nv-?1\b/i,
  /nv-?2\b/i,
  /negative vetting/i,
  /secret clearance/i,
  /top secret/i,
  /defence clearance/i,
  /defense clearance/i,
  /security clearance required/i,
];

const AMBIGUOUS_SIGNALS = [
  /eligibility to obtain clearance/i,
  /right to work/i,
];

const ELIGIBLE_SIGNALS = [
  /must have right to work in australia/i,
  /sponsorship (offered|available|provided)/i,
];

export function assessWorkRights(title, snippet = '') {
  const text = `${title} ${snippet}`;

  for (const re of CITIZENSHIP_BLOCKERS) {
    if (re.test(text)) {
      return {
        status: 'ineligible',
        label: 'citizenship_required',
        reason: 'Australian citizenship or permanent residency explicitly required.',
        subclass485Compatible: false,
      };
    }
  }

  for (const re of CLEARANCE_BLOCKERS) {
    if (re.test(text)) {
      return {
        status: 'ineligible',
        label: 'clearance_required',
        reason: 'Security clearance required — not available to temporary visa holders.',
        subclass485Compatible: false,
      };
    }
  }

  for (const re of AMBIGUOUS_SIGNALS) {
    if (re.test(text)) {
      return {
        status: 'ambiguous',
        label: 'needs_manual_review',
        reason: 'Work-rights language is ambiguous — manual review recommended.',
        subclass485Compatible: null,
      };
    }
  }

  for (const re of ELIGIBLE_SIGNALS) {
    if (re.test(text)) {
      return {
        status: 'eligible',
        label: 'explicit_work_rights',
        reason: 'Role explicitly accepts candidates with right to work in Australia.',
        subclass485Compatible: true,
      };
    }
  }

  return {
    status: 'eligible',
    label: 'no_blocker_detected',
    reason: 'No citizenship, PR, or clearance requirement detected.',
    subclass485Compatible: true,
  };
}
