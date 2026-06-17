# AI-Assisted Career Operations System

A human-in-the-loop job assessment workflow for Australian graduate job-seekers.

This system provides transparent, rule-based evaluation of job opportunities
with mandatory human verification at every decision point. It does not scrape
job portals, submit applications automatically, or make final hiring decisions.

> **Portfolio project.** All examples use synthetic data. No real job
> applications, personal information, or copyrighted job descriptions are
> included. See [LEGAL_DISCLAIMER.md](LEGAL_DISCLAIMER.md) and
> [docs/privacy-and-sanitisation.md](docs/privacy-and-sanitisation.md).

---

## Business Problem

Graduate job-seekers in Australia — particularly those on temporary visas —
face a noisy job market where many listings are ineligible due to citizenship
requirements, security clearance obligations, or seniority expectations.
Manually checking each listing for these constraints is time-consuming and
error-prone.

## System Evolution

This project began as a fully automated job-discovery pipeline that scraped
portals, classified roles, and pushed results to a tracking database.
Production testing revealed that anti-bot restrictions, inaccessible
job-detail pages, expired links, and maintenance costs exceeded the practical
value of full automation.

The system was deliberately redesigned into a human-in-the-loop workflow:

```
Manual search or external research tools
  → Structured job assessment
  → Work-rights and seniority checks
  → Evidence-based fit scoring
  → Human verification
  → Resume tailoring
  → Application tracking
```

This redesign is documented as a product improvement decision in
[docs/discovery-deprecation.md](docs/discovery-deprecation.md) and
[docs/portfolio-case-study.md](docs/portfolio-case-study.md).

## Architecture

```mermaid
flowchart TD
    A[Human: Manual Search] --> B[Job Listing Input]
    B --> C[Duplicate Detection]
    C --> D{Duplicate?}
    D -->|Yes| E[Skip]
    D -->|No| F[Work-Rights Assessment]
    F --> G{Eligible?}
    G -->|Ineligible| H[Reject: Citizenship / Clearance]
    G -->|Ambiguous| I[Flag for Human Review]
    G -->|Eligible| J[Seniority Filter]
    J --> K{Appropriate Level?}
    K -->|Senior| L[Reject: Seniority]
    K -->|Early Career| M[Role Taxonomy Classification]
    M --> N[Fit Score Calculation]
    N --> O{Score >= 65?}
    O -->|No| P[Skip]
    O -->|Yes| Q[Recommendation]
    Q --> R[Human Verification Required]
    R --> S[Application Decision]
```

See [docs/architecture.md](docs/architecture.md) for the full design.

## Key Features

### Role-Family Classification

A 5-tier taxonomy classifies roles by relevance:

| Tier | Description | Example |
|------|-------------|---------|
| 1 | Core BA / Automation / Transformation | Business Analyst, AI BA |
| 2 | Transformation-adjacent (with context) | Change Analyst, Operating Model Analyst |
| 3 | Data / BI analyst track | Data Analyst, Reporting Analyst |
| 4 | AI keyword boosts (JD-level) | GenAI, Copilot, intelligent automation |
| 5 | Enterprise transformation boosts | Digital modernisation, target operating model |

### Graduate and Early-Career Seniority Filtering

- **Rejects** senior, lead, principal, director, manager, architect titles
- **Accepts** graduate, junior, entry-level, associate, trainee roles
- **Flags** neutral analyst titles for context-based assessment

### Australian Work-Rights Assessment

- **Ineligible:** Australian citizenship required, permanent residency required,
  security clearance (Baseline, NV1, NV2, Secret, Top Secret)
- **Ambiguous:** "eligibility to obtain clearance", "right to work" without
  visa specifics — flagged for human review
- **Eligible:** no citizenship/clearance clause, sponsorship offered, or
  "right to work in Australia" (compatible with subclass 485)

### Transparent Fit Scoring (0–100)

| Component | Max Points |
|-----------|-----------|
| Freshness | 25 |
| Location (Australia) | 20 |
| Seniority fit | 20 |
| Role relevance | 20 |
| Liveness | 15 |
| Graduate bonus | +5 |
| AI keyword boost | +8 |
| Transformation boost | +7 |

**Minimum passing score: 65.** Every component is visible and auditable.

### Duplicate Detection

- Exact URL matching
- Normalised company name + fuzzy role-title matching
- Within-batch deduplication

### Human-Review Checkpoints

Every recommendation includes explicit verification gates:

- Work-rights ambiguity → verify visa eligibility with employer
- Unverified liveness → confirm posting is still open
- Partial taxonomy match → review full job description
- Unclear location → confirm Australian base
- Final review → read complete JD before submitting

## Transparent Decision Rules

All assessment logic is rule-based and deterministic. There are no opaque ML
models. Every score, recommendation, and rejection can be traced to a specific
rule in the source code.

See [docs/job-assessment-rubric.md](docs/job-assessment-rubric.md) for the
complete rubric.

## Example Assessment

Using synthetic data from [samples/](samples/):

```
Job:     Graduate Business Analyst — Wattle Corp — Sydney NSW
Score:   100/100 (capped)
Result:  Apply (recommended)

Breakdown:
  Freshness:           25/25  (posted 2 days ago)
  Location:            20/20  (Sydney, Australia)
  Seniority:           20/20  (graduate programme)
  Relevance:           20/20  (Tier 1: core BA)
  Liveness:            15/15  (verified open)
  Graduate bonus:       +5
  Transformation boost:  +1   ("digital transformation" in description)
  Raw total:           106    (capped at 100)

Checkpoints:
  [x] Read the complete job description and confirm fit before submitting.
```

```
Job:     Business Analyst — Gumtree Services — Canberra ACT
Score:   0/100
Result:  Skip (hard reject)
Reason:  Australian citizenship required. Baseline security clearance.

  → Ineligible for subclass 485 visa holder.
```

## Testing

```bash
npm test
```

All tests use synthetic data. No network calls, no external dependencies, no
credentials required.

```bash
npm run check-syntax
```

## Privacy and Copyright Safeguards

- No real job applications are included
- No copyrighted job descriptions are redistributed
- All examples are synthetic and clearly labelled
- No API keys, Notion credentials, or production tokens are present
- Private source data remains outside this repository
- The `.gitignore` enforces exclusion of environment files, credentials, and
  personal data

See [docs/privacy-and-sanitisation.md](docs/privacy-and-sanitisation.md).

## Limitations

- The system does not verify whether a job posting is currently open. Liveness
  status must be confirmed manually.
- Assessment rules are designed for Australian graduate BA/data/transformation
  roles. They may not generalise to other markets or career stages.
- The fit score is a structured heuristic, not a predictive model. It indicates
  relevance, not probability of success.
- The system does not interact with job portals, submit applications, or contact
  employers.

## Lessons Learned

1. **Full automation is not always the best solution.** The original automated
   pipeline was deprecated because maintenance costs exceeded practical value.
2. **Transparent rules beat black-box scoring.** Auditable decisions build
   trust.
3. **Validation gates catch problems early.** Checking the hardest constraints
   first prevents wasted effort.
4. **Ambiguity should trigger review, not rejection.** Human judgement is more
   valuable than aggressive filtering.
5. **Iterative redesign is a strength.** Building, testing, and pivoting based
   on evidence is legitimate engineering.

See [docs/lessons-learned.md](docs/lessons-learned.md) and
[docs/portfolio-case-study.md](docs/portfolio-case-study.md).

## How This Demonstrates BA and AI/Automation Capabilities

| Capability | Evidence |
|-----------|---------|
| Requirements decomposition | Structured functional and non-functional requirements |
| Workflow design | End-to-end assessment pipeline with sequential validation |
| Rule-based decision systems | 5-tier taxonomy, weighted scoring, eligibility gates |
| Exception handling | Ambiguous signals routed to human review |
| Data quality management | Deduplication, normalisation, consistent classification |
| Product iteration | Evidence-based pivot from automation to human-in-the-loop |
| Risk management | Visa eligibility checks prevent costly application errors |
| Stakeholder analysis | Balancing job-seeker efficiency with employer respect |
| Technical implementation | Node.js modules with comprehensive test coverage |
| Documentation and governance | Transparent rubric, architecture docs, case study |

## Local Setup

```bash
git clone <repository-url>
cd career-ops-human-in-the-loop
npm test
```

No external dependencies are required. The project uses only Node.js built-in
modules.

## Project Structure

```
src/
  role-taxonomy.mjs         5-tier role classification
  work-rights-rules.mjs     Australian visa and clearance checks
  seniority-rules.mjs       Graduate / early-career filtering
  fit-score.mjs             Weighted multi-factor scoring
  duplicate-detection.mjs   URL and fuzzy company+role dedup
  assessment-engine.mjs     Pipeline orchestrator

tests/                      Comprehensive tests (synthetic data only)
samples/                    Synthetic jobs, candidate profile, assessment output
docs/                       Architecture, rubric, case study, lessons learned
```

## Attribution

This project includes code adapted from
[career-ops](https://github.com/santifer/career-ops) by Santiago Fernández de
Valderrama (MIT License). See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the full attribution.

## Licence

[MIT](LICENSE)

---

*This repository is a portfolio demonstration. It does not guarantee employment
outcomes, verify the current status of any live job vacancy, or make final
hiring decisions. All assessment outputs are indicative and require human
verification.*
