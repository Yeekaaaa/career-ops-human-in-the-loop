# Privacy and Sanitisation

## Purpose

This document explains how the public portfolio repository was created from a
private project while ensuring no personal data, credentials, or copyrighted
content was included.

## What Is Not Included

- **No private job applications.** No real application records, tracking data,
  or pipeline state from the original project is present.
- **No real job descriptions.** No complete or partial copyrighted job
  descriptions from any employer, job board, or recruitment platform are
  reproduced. All job listing examples are synthetic.
- **No API keys or credentials.** No Notion API tokens, database IDs, AI
  provider keys, or any other credentials are included.
- **No personal data.** No real names, contact details, educational history,
  employment history, or personal dates from the original user are present.
- **No production output.** No evaluation reports, generated PDFs, debug
  snapshots, or scraped data from the original pipeline are included.

## What Is Included

- **Rewritten assessment logic.** The role taxonomy, work-rights rules,
  seniority filtering, fit scoring, and duplicate detection were rewritten from
  documented behaviour specifications. Where implementation is materially based
  on the original project, attribution is provided in source-file headers and
  in [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).
- **Synthetic examples.** All candidate profiles, job listings, and assessment
  outputs are fictional and clearly labelled as synthetic.
- **Documentation.** Architecture, rubric, and process documents describe the
  system design without exposing private operational details.

## Sanitisation Process

1. The original private project was inspected read-only.
2. Only safe documentation and source files (containing no credentials or
   personal data) were reviewed.
3. Reusable logic was identified and rewritten into a clean module structure.
4. All examples were created as synthetic data.
5. The public repository was built from scratch with its own Git history.
6. Automated scans verified the absence of personal identifiers, credentials,
   API key patterns, and private file paths.

## Private Data Locations

The following directories and files from the original project were never opened,
copied, or referenced:

- `.env` and environment files
- `data/` (application records, scan history)
- `debug/` (production snapshots)
- `output/`, `reports/`, `batch/` (evaluation results)
- `jds/` (job descriptions)
- `config/profile.yml` (personal targeting configuration)
- CV, resume, and personal profile files
- Interview preparation and writing sample directories

## Ongoing Safeguards

- The `.gitignore` excludes environment files, credential directories, CV files,
  and private data directories.
- No module in this repository makes network calls or reads external files.
- All test data is synthetic and embedded in the test files.
