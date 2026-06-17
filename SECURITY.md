# Security Policy

## Scope

This is a portfolio demonstration project. It does not process live data,
connect to external APIs, or handle production credentials in its public form.

## Reporting Issues

If you discover a security concern in this repository (such as an accidentally
committed credential, a path disclosure, or a logic vulnerability), please open
a GitHub issue or contact the repository owner directly.

## Design Principles

- No API keys, tokens, or credentials are included in the repository
- No real personal data is present — all examples are synthetic
- The `.gitignore` excludes environment files, credential directories, and private data
- Assessment logic uses only in-memory data with no external network calls
