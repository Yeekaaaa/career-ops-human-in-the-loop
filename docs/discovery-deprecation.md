# Discovery Deprecation Notice

**Status:** Automated job discovery deprecated; system redesigned as
human-in-the-loop assessment workflow.

## Why Automated Discovery Was Deprecated

The original system included an automated daily discovery pipeline that searched
Australian job boards (SEEK, LinkedIn, Indeed, GradConnection) and ATS boards
(Greenhouse, Ashby, Lever) for postings matching a 5-tier role taxonomy.

Discovery was deprecated because:

- **Anti-bot restrictions** — major job portals increasingly block automated
  access, returning 403 errors, CAPTCHAs, or empty responses.
- **Inaccessible job-detail pages** — individual posting pages often could not
  be verified programmatically, leading to uncertain liveness status.
- **Expired and stale links** — automated search results frequently included
  closed or expired listings that wasted evaluation effort.
- **Verification uncertainty** — distinguishing genuinely open roles from stale
  search-engine results proved unreliable at scale.
- **Model session limits** — AI-assisted discovery hit rate limits and session
  quotas, reducing batch reliability.
- **Maintenance cost** — keeping up with portal API changes, page structure
  updates, and rate-limit adjustments exceeded the practical value of full
  automation.

## What Replaced It

The system was redesigned into a deliberate human-in-the-loop workflow:

1. **Manual search** — the user finds jobs through manual search, recruiter
   referrals, or external research tools.
2. **Structured assessment** — job listings are evaluated against the documented
   rubric (work rights, seniority, taxonomy, fit score).
3. **Human verification** — every recommendation includes checkpoints requiring
   human confirmation before action.
4. **Resume tailoring** — accepted listings proceed to application preparation.
5. **Application tracking** — outcomes are recorded for pipeline management.

## What Remains Operational

| Capability | Status |
|-----------|--------|
| Role taxonomy classification | Active |
| Work-rights assessment | Active |
| Seniority filtering | Active |
| Fit-score calculation | Active |
| Duplicate detection | Active |
| Human-review checkpoints | Active |
| Automated web scraping | Deprecated |
| Portal scanning | Deprecated |
| Browser automation | Deprecated |

## Design Decision

This deprecation is a product improvement, not a project failure. The automated
discovery pipeline successfully demonstrated that:

- Structured role taxonomy enables consistent classification
- Multi-factor scoring produces transparent, auditable recommendations
- Validation gates catch ineligible roles early

The redesign preserves these strengths while removing the components that
required unsustainable maintenance and produced unreliable results at scale.
