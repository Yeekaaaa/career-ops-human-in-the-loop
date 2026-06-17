# Lessons Learned

## 1. Full Automation Is Not Always the Best Solution

The original hypothesis was that an end-to-end automated pipeline — from
discovery through evaluation to application tracking — would be the most
efficient approach. Production testing proved otherwise.

**What happened:** Anti-bot restrictions, inaccessible job-detail pages, expired
links, and model session limits created a maintenance burden that exceeded the
value of automation.

**Lesson:** Automation is valuable where it reduces repetitive human effort on
stable, well-defined tasks. Where the external environment is adversarial or
unstable (changing portal structures, rate limits, anti-scraping measures), a
human-in-the-loop approach is more robust.

## 2. Transparent Rules Beat Black-Box Scoring

The fit-score framework uses explicit, weighted components with documented
thresholds. Every rejection or recommendation can be traced to a specific rule
and score component.

**Lesson:** Transparent, auditable decision rules build trust — both for the
user operating the system and for anyone reviewing the portfolio. "The system
recommended this because..." is more valuable than "the AI said so."

## 3. Validation Gates Catch Problems Early

Sequential validation — work rights first, then seniority, then taxonomy, then
scoring — prevents wasted effort on clearly ineligible listings.

**Lesson:** Fail-fast gates are a form of requirements validation. Checking the
hardest constraints first (citizenship, clearance) avoids investing time in
downstream evaluation of jobs that can never be applied for.

## 4. Deduplication Is a Data Quality Investment

Job listings appear on multiple portals, under slightly different company names,
with variant titles. Without deduplication, the same opportunity wastes
evaluation effort repeatedly.

**Lesson:** Normalisation (stripping Pty Ltd, Limited, Group) and fuzzy matching
(role-word overlap) are simple but high-value data-quality techniques.

## 5. Ambiguity Should Trigger Review, Not Rejection

Early versions of the system hard-rejected any listing with unclear work-rights
language. This was too aggressive — some ambiguous listings turned out to be
genuine opportunities.

**Lesson:** When a signal is ambiguous, flag it for human review rather than
auto-rejecting. The cost of a false positive (reviewing a listing that turns out
to be ineligible) is much lower than the cost of a false negative (missing a
genuine opportunity).

## 6. Iterative Redesign Is a Strength

Pivoting from full automation to human-in-the-loop was not a failure — it was an
evidence-based product decision. The discovery pipeline had to be built and
tested in production to understand the real constraints.

**Lesson:** Building something, observing how it fails, and redesigning based on
evidence is a legitimate engineering approach. The redesigned system is simpler,
more reliable, and more honest about its capabilities.

## 7. Privacy and Sanitisation Are First-Class Requirements

Building a portfolio from a private project required systematic separation of
reusable logic from personal data, credentials, and production integrations.

**Lesson:** Treating privacy as a design constraint from the start — rather than
a cleanup task at the end — produces cleaner architecture and clearer module
boundaries.
