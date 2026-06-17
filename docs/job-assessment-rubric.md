# Job Assessment Rubric

> Adapted from the career-ops automated discovery pipeline.
> See [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md) for attribution.

## 1. Role Taxonomy (5-Tier System)

### Tier 1 — Core BA / Automation / Transformation (Highest Priority)

| Role | Family |
|------|--------|
| Business Analyst | core_ba |
| ICT Business Analyst | core_ba |
| Business Systems Analyst | core_ba |
| Junior Business Analyst | core_ba |
| Graduate Business Analyst | core_ba |
| AI Business Analyst | ai_automation_ba |
| GenAI Business Analyst | ai_automation_ba |
| Automation Business Analyst | ai_automation_ba |
| Digital Transformation Analyst | transformation |
| Business Transformation Analyst | transformation |
| Transformation Analyst | transformation |
| Process Analyst | process |
| Business Process Analyst | process |
| Process Improvement Analyst | process |
| Automation Analyst | ai_automation_ba |
| Intelligent Automation Analyst | ai_automation_ba |
| Business Improvement Analyst | process |
| Project Analyst | pmo |
| PMO Analyst | pmo |

### Tier 2 — AI Transformation-Adjacent

Roles that require business/change/transformation context keywords in the
description to qualify.

| Role | Family |
|------|--------|
| Digital Analyst | transformation_adjacent |
| Transformation Coordinator | transformation_adjacent |
| Business Change Analyst | change |
| Change Analyst | change |
| Change and Communications Analyst | change |
| Operational Excellence Analyst | improvement |
| Continuous Improvement Analyst | improvement |
| Service Improvement Analyst | improvement |
| Operating Model Analyst | operating_model |
| Target Operating Model Analyst | operating_model |
| Strategy Analyst | strategy |
| Enterprise Analyst | enterprise |

**Context keywords** (at least one must appear): business, change,
transformation, process, operating model, target operating model, service
improvement, continuous improvement, operational excellence, communications,
enterprise, strategy, digital, modernisation, modernization, program.

### Tier 3 — Data / BI Analyst Track

| Role | Family |
|------|--------|
| Data Analyst | data_bi |
| Business Intelligence Analyst | data_bi |
| BI Analyst | data_bi |
| Reporting Analyst | data_bi |
| Insights Analyst | data_bi |
| Commercial Analyst | commercial |
| Performance Analyst | commercial |
| Operations Analyst | commercial |
| Customer Analyst | commercial |
| Risk Analyst | risk_finance |
| Finance Analyst | risk_finance |
| Graduate Analyst | graduate |
| Graduate Data Analyst | graduate |

### Tier 4 — AI / Automation Keyword Boosts (JD-Level)

These keywords in the description body add bonus points (max +8):
artificial intelligence, generative ai, genai, microsoft copilot, chatgpt,
agentic ai, hyperautomation, intelligent automation, process automation,
ai adoption, ai enablement, ai governance, responsible ai, copilot, llm,
automation.

### Tier 5 — Government / Banking / Enterprise Transformation Boosts

Keywords (max +7): future of work, digital modernisation, business
modernisation, operating model, target operating model, process transformation,
service transformation, enterprise transformation, technology transformation,
business readiness, business change, change management, transformation program,
digital transformation.

## 2. Graduate Visa (Subclass 485) Work-Rights Assessment

### Hard Exclusions (Auto-Reject)

| Signal | Action |
|--------|--------|
| "Australian citizenship required" / "citizens only" | Ineligible |
| "Permanent residency required" / "must be PR" | Ineligible |
| "Baseline security clearance" | Ineligible |
| "NV1" / "NV2" / "Negative Vetting" | Ineligible |
| "Secret clearance" / "Top Secret" | Ineligible |
| "Defence/defense clearance required" | Ineligible |

### Ambiguous (Flag for Manual Review)

| Signal | Action |
|--------|--------|
| APS federal roles without explicit clearance | Flag |
| "Eligibility to obtain clearance" without level | Flag |
| "Right to work" without specifying visa types | Flag |

### Generally Compatible with 485

| Signal | Action |
|--------|--------|
| State government roles (unless clearance stated) | Eligible |
| Private sector with no citizenship/clearance clause | Eligible |
| "Must have right to work in Australia" | Eligible |
| Sponsorship offered | Eligible |

## 3. Seniority Exclusions

### Title-Based Rejects

- senior, lead, principal, director, manager, head of, chief
- product owner, scrum master, program manager, project manager
- business architect, solution architect, enterprise architect
- data scientist, data engineer, ML engineer, AI engineer
- software engineer, software developer, DevOps
- security analyst, network analyst
- "5+ years", "7+ years", "10+ years"

### Positive Early-Career Signals

- graduate, junior, entry level, associate, internship, trainee, early career

## 4. Fit Score Framework (0–100 Scale)

| Component | Max Points | Scoring |
|-----------|-----------|---------|
| **Freshness** | 25 | ≤7 days: 25 · 8–14 days: 12 · >14 days: 0 (reject) |
| **Location** | 20 | Australia confirmed: 20 · Unclear: 10 · Overseas: 0 (reject) |
| **Seniority** | 20 | Early career/graduate: 20 · Neutral analyst: 12 · Senior: 0 (reject) |
| **Relevance** | 20 | Tier 1: 20 · Tier 2: 17 · Tier 3: 15 · Partial: 10 · Unrelated: 0 (reject) |
| **Liveness** | 15 | Open/confirmed: 15 · Probable: 13 · Uncertain: 7 · Closed: 0 |
| **Graduate bonus** | +5 | If role is a graduate programme |
| **AI keyword boost** | +8 max | Per AI/automation keyword in description |
| **Transformation boost** | +7 max | Per transformation keyword in description |

**Minimum fit score to pass: 65**

## 5. Duplicate Detection

Jobs are deduplicated at three levels:

1. **Exact URL match**
2. **Normalised company + fuzzy role-title match**
3. **Within-batch URL dedup**

Company name normalisation strips: australia, anz, group, limited, ltd, pty,
inc, llc, co.

## 6. Using This Rubric Manually

When assessing a job posting without the automated pipeline:

1. **Check work rights first.** If citizenship, PR, or clearance is required — ineligible.
2. **Check seniority.** If the title contains senior/lead/principal/manager/director or 5+ years — skip.
3. **Match to taxonomy.** Find the closest tier. Tier 1 is strongest; Tier 3 is acceptable.
4. **Check location.** Must be in Australia or remote-within-Australia.
5. **Check freshness.** Prefer ≤7 days. Accept 8–14 days if other signals are strong.
6. **Scan for keyword boosts.** AI/automation and transformation keywords add value.
7. **Estimate fit score.** Sum the components. If ≥65, proceed to full evaluation.
8. **Human review.** Read the complete job description before taking action.
