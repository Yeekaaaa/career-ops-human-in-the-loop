# Architecture

## System Overview

The AI-Assisted Career Operations System is a human-in-the-loop workflow for
structured job assessment. It replaces fully automated job discovery with a
deliberate process where humans supply candidate job listings and the system
provides transparent, evidence-based evaluation.

## Architecture Diagram

```mermaid
flowchart TD
    A[Human: Manual Search or External Research] --> B[Job Listing Input]
    B --> C[Duplicate Detection]
    C --> D{Duplicate?}
    D -->|Yes| E[Flag and Skip]
    D -->|No| F[Work-Rights Assessment]
    F --> G{Eligible?}
    G -->|Ineligible| H[Hard Reject — Citizenship / Clearance]
    G -->|Ambiguous| I[Flag for Human Review]
    G -->|Eligible| J[Seniority Filter]
    J --> K{Appropriate Level?}
    K -->|Senior/Specialist| L[Hard Reject — Seniority]
    K -->|Early Career / Neutral| M[Role Taxonomy Classification]
    M --> N[Fit Score Calculation]
    N --> O{Score >= 65?}
    O -->|No| P[Skip — Below Threshold]
    O -->|Yes| Q[Recommendation Generation]
    Q --> R{Human Review Needed?}
    R -->|Yes| S[Review — Human Verification Required]
    R -->|No| T[Apply — Recommended for Application]
    S --> U[Human Decision]
    T --> U
    U --> V[Resume Tailoring]
    V --> W[Application Tracking]
```

## Module Structure

```
src/
├── role-taxonomy.mjs        5-tier role classification
├── work-rights-rules.mjs    Australian visa and clearance checks
├── seniority-rules.mjs      Graduate / early-career filtering
├── fit-score.mjs            Weighted multi-factor scoring
├── duplicate-detection.mjs  URL and fuzzy company+role dedup
└── assessment-engine.mjs    Orchestrator — runs the full pipeline
```

## Data Flow

1. **Input** — The user supplies job listings from manual search, recruiter
   referrals, or external research tools. The system does not scrape or
   automatically discover jobs.

2. **Deduplication** — Listings are checked against previously seen URLs and
   normalised company+role combinations to prevent repeated evaluation.

3. **Assessment Gates** — Each listing passes through sequential validation:
   - Work-rights eligibility (citizenship, PR, security clearance)
   - Seniority appropriateness (reject senior; accept graduate/junior)
   - Role taxonomy matching (5-tier classification)
   - Location verification (Australia-only)
   - Freshness check (prefer ≤7 days; reject >14 days)

4. **Scoring** — Jobs that pass all gates receive a weighted fit score (0–100)
   combining freshness, location, seniority, relevance, liveness, and keyword
   boosts.

5. **Recommendation** — Based on score and review flags:
   - **Apply** — score ≥65, no ambiguity, all gates passed
   - **Review** — score ≥65 but human verification needed
   - **Maybe** — score 50–64, borderline
   - **Skip** — score <50 or hard rejection

6. **Human Decision** — The system never submits an application. Every
   recommendation is a suggestion for the human to accept, modify, or override.

## Design Principles

- **Transparency** — every score component is visible and auditable
- **No black boxes** — rule-based, not ML-based; every decision can be explained
- **Human authority** — the system recommends, the human decides
- **Fail safe** — ambiguous signals result in human review, not auto-rejection
