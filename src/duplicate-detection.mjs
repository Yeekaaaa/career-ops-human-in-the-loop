// Portions adapted from career-ops by Santiago Fernández de Valderrama (MIT).
// See THIRD_PARTY_NOTICES.md for the full licence text.

/**
 * Duplicate detection for job listings.
 *
 * Deduplicates by:
 *   1. Exact URL match
 *   2. Normalised company + fuzzy role-title match
 *   3. Within-batch URL dedup
 */

const COMPANY_STRIP = /\b(australia|anz|group|limited|ltd|pty|inc|llc|co)\b/gi;

const ROLE_STOPWORDS = new Set([
  'senior', 'junior', 'lead', 'staff', 'principal', 'head', 'chief',
  'manager', 'director', 'associate', 'intern', 'contractor',
  'remote', 'hybrid', 'onsite',
]);

export function normaliseCompany(name) {
  return (name || '')
    .toLowerCase()
    .replace(/[()]/g, '')
    .replace(COMPANY_STRIP, '')
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function normaliseRole(role) {
  return (role || '')
    .toLowerCase()
    .replace(/[()]/g, ' ')
    .replace(/[^a-z0-9 /]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function rolesMatch(roleA, roleB) {
  const filterStopwords = (words) =>
    words.filter((w) => !ROLE_STOPWORDS.has(w) && w.length > 2);

  const wordsA = filterStopwords(normaliseRole(roleA).split(/\s+/));
  const wordsB = filterStopwords(normaliseRole(roleB).split(/\s+/));

  if (wordsA.length === 0 || wordsB.length === 0) return false;

  const overlap = wordsA.filter((w) => wordsB.includes(w));
  const smaller = Math.min(wordsA.length, wordsB.length);
  return overlap.length >= 2 && overlap.length / smaller >= 0.6;
}

export function findDuplicates(jobs) {
  const seen = new Map();
  const duplicates = [];
  const unique = [];

  for (const job of jobs) {
    const url = (job.url || '').trim().toLowerCase();
    if (url && seen.has(url)) {
      duplicates.push({ job, duplicateOf: seen.get(url), reason: 'exact_url' });
      continue;
    }

    const companyKey = normaliseCompany(job.company);
    let isDup = false;

    for (const existing of unique) {
      if (normaliseCompany(existing.company) !== companyKey) continue;
      if (rolesMatch(job.title, existing.title)) {
        duplicates.push({ job, duplicateOf: existing, reason: 'company_role_match' });
        isDup = true;
        break;
      }
    }

    if (!isDup) {
      unique.push(job);
      if (url) seen.set(url, job);
    }
  }

  return { unique, duplicates };
}
