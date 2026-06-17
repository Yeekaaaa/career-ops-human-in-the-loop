# Portfolio Case Study: AI-Assisted Career Operations System

## Context

A recent graduate in Australia, holding a temporary graduate visa (subclass
485), needed a systematic approach to evaluating job opportunities. The
Australian job market presents specific challenges for temporary visa holders:
many roles require citizenship or security clearance, seniority expectations
vary widely, and the volume of listings on major portals makes manual assessment
time-consuming.

## Problem

How can a graduate job-seeker efficiently identify relevant, eligible, and
high-quality opportunities from a large and noisy market — while ensuring that
visa constraints, seniority requirements, and role relevance are assessed
consistently?

## Initial Hypothesis

An end-to-end automated pipeline could discover, evaluate, and track job
opportunities without manual intervention. The system would scrape job portals,
classify roles against a taxonomy, assess eligibility, score fit, and push
results to a tracking system — all on a daily schedule.

## Stakeholders and User Needs

| Stakeholder | Need |
|-------------|------|
| Job-seeker (primary user) | Save time by filtering irrelevant or ineligible listings early |
| Job-seeker | Transparent scoring so they understand why a role was recommended or skipped |
| Job-seeker | Confidence that visa eligibility was correctly assessed |
| Job-seeker | No accidental applications to roles requiring citizenship or clearance |
| Employers | No spam or automated submissions — human-reviewed applications only |

## Requirements

### Functional

- Classify roles into a structured taxonomy (BA, data, transformation, etc.)
- Assess work-rights eligibility for subclass 485 visa holders
- Filter out senior roles inappropriate for graduate/entry-level candidates
- Score job fit using weighted, transparent criteria
- Detect duplicate listings across portals
- Generate recommendations with mandatory human-review checkpoints

### Non-Functional

- All decision rules must be auditable and explainable
- No personal data in the public portfolio
- No automated application submission — human authority over all actions
- Assessment logic must be testable with synthetic data

## First Solution

The initial implementation was a fully automated daily pipeline:

1. Search multiple job portals using a 5-tier role taxonomy
2. Extract individual job URLs from search results
3. Verify liveness (is the posting still open?)
4. Classify, score, and filter results
5. Push confirmed opportunities to a Notion tracking database
6. Generate tailored resumes for top matches

This pipeline was built using Node.js, Playwright (for browser automation),
Claude (for AI-assisted search and evaluation), and the Notion SDK.

## Production Constraints Observed

After deploying the automated pipeline, several constraints emerged:

| Constraint | Impact |
|-----------|--------|
| Anti-bot restrictions (403 errors, CAPTCHAs) | Major portals blocked automated access |
| Inaccessible job-detail pages | Individual listings could not be verified programmatically |
| Expired and stale links | Search results included closed or expired postings |
| Verification uncertainty | Could not reliably distinguish open from closed roles |
| AI model session limits | Batch discovery hit rate quotas, reducing reliability |
| Portal structure changes | Scraping selectors broke as sites updated their HTML |
| Maintenance cost | Ongoing fixes exceeded practical value of automation |

## Evidence and Failure Modes

- **Liveness uncertainty:** a significant proportion of discovered URLs returned
  uncertain verification status — the system could not confirm whether the
  position was genuinely open.
- **Anti-bot responses:** SEEK and other major portals returned access-denied
  responses to automated requests, even with browser automation.
- **Stale results:** Google search results for site-specific queries often
  included listings that had been closed or removed from the portal.
- **Session exhaustion:** AI-assisted discovery hit session limits mid-batch,
  requiring snapshot preservation to avoid data loss.

## Decision to Pivot

Based on this evidence, the decision was made to deprecate automated discovery
and redesign the system as a human-in-the-loop workflow. This was a deliberate
product decision, not a project abandonment:

- The assessment framework (taxonomy, scoring, eligibility checks) was working
  well and producing reliable results.
- The discovery mechanism (automated search and scraping) was unreliable and
  costly to maintain.
- Separating "finding jobs" from "evaluating jobs" allowed the evaluation
  framework to be used with any job source — manual search, recruiter referrals,
  or external research tools.

## Redesigned Workflow

```
Manual search or external research tools
  → Structured job assessment (taxonomy, eligibility, scoring)
  → Work-rights and seniority checks
  → Evidence-based fit scoring
  → Human verification at mandatory checkpoints
  → Resume tailoring
  → Application tracking
```

### Key changes

| Before | After |
|--------|-------|
| Automated portal scraping | Human-sourced listings |
| AI-driven liveness verification | Human confirms posting is open |
| Batch push to Notion | Structured assessment output |
| Unsupervised daily runs | Human-initiated evaluation |

## Controls and Governance

- **Mandatory human review** — no recommendation proceeds without human
  verification.
- **Transparent scoring** — every score component is visible and traceable.
- **Fail-safe ambiguity** — unclear work-rights or liveness signals trigger
  review, not auto-rejection.
- **Sequential gates** — the hardest constraints (citizenship, clearance) are
  checked first to prevent wasted effort.
- **Duplicate detection** — normalised company names and fuzzy role matching
  prevent repeated evaluation.

## Outcomes

- Assessment logic produces consistent, explainable recommendations.
- Work-rights checks prevent wasted effort on ineligible roles.
- Seniority filtering correctly separates graduate/junior roles from senior
  positions.
- The human-in-the-loop design is more reliable than the fully automated
  pipeline it replaced.
- The public portfolio demonstrates the system without exposing private data.

## Lessons Learned

1. **Build to learn, then redesign.** The automated pipeline had to be built and
   tested in production to reveal the real constraints. The redesign was informed
   by evidence, not speculation.
2. **Separate stable logic from volatile integrations.** The assessment rules
   were stable and reusable; the portal scraping was volatile. Separating them
   made the system more maintainable.
3. **Transparent rules build trust.** Auditable scoring is more valuable than
   opaque AI recommendations.
4. **Human-in-the-loop is a feature, not a limitation.** Keeping the human in
   control of application decisions is a design choice, not a workaround.

## BA Competencies Demonstrated

| Competency | Evidence |
|-----------|---------|
| Requirements decomposition | Functional and non-functional requirements, stakeholder needs |
| Workflow design | End-to-end assessment pipeline with sequential gates |
| Validation gates | Work-rights, seniority, taxonomy, freshness checks |
| Exception handling | Ambiguous signals trigger review instead of rejection |
| Operational feedback | Production constraints informed the redesign |
| Product iteration | Pivot from automation to human-in-the-loop |
| Risk management | Visa eligibility checks prevent costly application errors |
| Human-in-the-loop governance | Mandatory checkpoints at every decision point |
| Data quality | Deduplication, normalisation, and consistent classification |
| Stakeholder analysis | Balancing job-seeker needs with employer respect |

## Future Improvements

- Integration with structured job-board APIs (where available and permitted)
  rather than scraping
- Configurable candidate profiles for different visa types and seniority levels
- Weighted scoring adjustment based on application outcome feedback
- Export to common tracking formats (CSV, structured JSON)
- Expanded taxonomy covering additional role families and industries
