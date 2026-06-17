# Third-Party Notices

## career-ops

Several modules in this repository were substantially adapted from the
[career-ops](https://github.com/santifer/career-ops) project, an open-source
AI-powered job search pipeline by Santiago Fernández de Valderrama.

The original project is licensed under the MIT License:

```
MIT License

Copyright (c) 2026 Santiago Fernández de Valderrama

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Adapted modules

The following source files contain logic adapted from career-ops. Each file
includes an attribution header.

| Public module | Adapted from |
|---|---|
| `src/role-taxonomy.mjs` | `discovery-role-taxonomy.mjs` |
| `src/work-rights-rules.mjs` | `discovery-engine.mjs` (citizenship assessment) |
| `src/seniority-rules.mjs` | `discovery-engine.mjs` (seniority assessment) |
| `src/fit-score.mjs` | `discovery-engine.mjs` (fit-score framework) |
| `src/duplicate-detection.mjs` | `dedup-tracker.mjs` (normalisation and matching) |
| `docs/job-assessment-rubric.md` | `docs/job-assessment-rubric.md` |

All adaptations were rewritten for the public portfolio context. Production
integrations (Notion, Playwright, Claude subprocess execution, Gemini) were
removed. All examples use synthetic data.
