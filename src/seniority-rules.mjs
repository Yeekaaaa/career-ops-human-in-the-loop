// Portions adapted from career-ops by Santiago Fernández de Valderrama (MIT).
// See THIRD_PARTY_NOTICES.md for the full licence text.

/**
 * Seniority filtering for graduate and early-career job targeting.
 *
 * Rejects roles that require senior-level experience and identifies
 * positive early-career signals such as graduate programmes, junior
 * positions, and entry-level roles.
 */

const SENIOR_TITLE_PATTERNS = [
  /\bsenior\b/i, /\blead\b/i, /\bprincipal\b/i, /\bdirector\b/i,
  /\bmanager\b/i, /\bhead of\b/i, /\bchief\b/i,
  /\bproduct owner\b/i, /\bscrum master\b/i, /\bprogram manager\b/i,
  /\bproject manager\b/i, /\bbusiness architect\b/i, /\bsolution architect\b/i,
  /\benterprise architect\b/i,
  /\bdata scientist\b/i, /\bdata engineer\b/i, /\bml engineer\b/i,
  /\bai engineer\b/i, /\bsoftware engineer\b/i, /\bsoftware developer\b/i,
  /\bdevops\b/i, /\bsecurity analyst\b/i, /\bnetwork analyst\b/i,
  /\b(5|7|10)\+?\s*years?\b/i,
];

const EARLY_CAREER_SIGNALS = /\b(graduate|junior|entry.?level|associate|internship|trainee|early career)\b/i;

const GRADUATE_PROGRAM_SIGNAL = /\bgraduate\s+program\b/i;

export function assessSeniority(title, snippet = '') {
  const text = `${title} ${snippet}`.toLowerCase();

  if (SENIOR_TITLE_PATTERNS.some((re) => re.test(title))) {
    return {
      status: 'reject',
      label: 'senior_or_specialist',
      reason: 'Title indicates senior, lead, or specialist-level role.',
    };
  }

  if (GRADUATE_PROGRAM_SIGNAL.test(text)) {
    return {
      status: 'accept',
      label: 'graduate_program',
      reason: 'Graduate programme — early-career by definition.',
    };
  }

  if (EARLY_CAREER_SIGNALS.test(text)) {
    return {
      status: 'accept',
      label: 'early_career',
      reason: 'Positive early-career signal detected in title or description.',
    };
  }

  if (/\banalyst\b/i.test(title) && !SENIOR_TITLE_PATTERNS.some((re) => re.test(title))) {
    return {
      status: 'neutral',
      label: 'neutral_analyst',
      reason: 'Analyst title without explicit seniority indicator — may suit early career.',
    };
  }

  return {
    status: 'reject',
    label: 'not_relevant_seniority',
    reason: 'No early-career signal detected.',
  };
}
