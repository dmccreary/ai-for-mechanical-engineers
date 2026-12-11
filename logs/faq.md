# FAQ Generator Session Log

- **Date:** 2026-12-11
- **Skill:** faq-generator v1.0
- **Model:** Claude Opus 5.5
- **Context:** run while the glossary-generator skill was running in a parallel session

## Inputs

| Input | State at start | Notes |
|---|---|---|
| `docs/course-description.md` | Complete, quality score 98 | Bloom's outcomes present |
| `docs/learning-graph/learning-graph.csv` | 311 concepts, 499 edges | Valid DAG, no cycles |
| `docs/glossary.md` | Missing at start, then present (311 terms) | Written by the parallel glossary session partway through this run |
| `docs/chapters/*/index.md` | 17 chapters, about 187,000 words | All 311 concepts appear in a chapter's Concepts Covered table |
| `docs/faq.md` | Did not exist | Nothing to merge |
| `CONTENT-GENERATION-GUIDE.md` | Read before writing | Followed list spacing, Pico code rules, arm naming, companion-book linking |

Content completeness score: 100/100.

## Handling the Concurrent Glossary Run

- The FAQ did not depend on the glossary. Terminology came from the chapters' Concepts Covered tables and Key Takeaways, which the glossary is also built from.
- `glossary.md` was linked only after it existed on disk, from one Getting Started question.
- `mkdocs.yml` was edited last, with two small targeted edits after re-reading the current nav. By then the glossary session had already added `Glossary` and `Glossary Quality Report`. This session added only:
    - `FAQ: faq.md`, just above `Glossary`
    - `FAQ Quality Report` and `FAQ Coverage Gaps` under `Learning Graph`, after `Glossary Quality Report`
- No glossary files were touched.

## Process

1. Extracted each chapter's summary, concept list, headings, and Key Takeaways, then read the specific sections the answers rely on (stakes levels, verification checklist, hint ladder, course AI policy, AI use log, board differences, outdated Pico advice, emergency stop, AI command validation, layers of safety, privacy check, prompt template, context overflow, capstone, team AI agreement, and others).
2. Drafted 108 questions in six categories, checking each number used in a worked example against the chapter text.
3. Validated with a script: question format, link targets, anchor links, list spacing, duplicates, word counts, examples, Bloom distribution, reading level, and concept coverage.
4. First coverage pass was 75% (232/311). The gaps clustered in Chapter 3 (problem-solving sequence), Chapter 7 (Python basics), Chapter 9 (mechanics), Chapter 4 (prompt iteration), Chapter 11 (wiring checks), and Chapter 17 (notebooks). Added 12 targeted questions and aligned the "good prompt" answer with the glossary's prompt-element terms. Final coverage: 94% (293/311).
5. Generated the chatbot JSON, the quality report, and the coverage gaps report.
6. Added nav entries and ran a strict build.

## Outputs

| File | Contents |
|---|---|
| `docs/faq.md` | 120 questions in 6 categories, about 20,400 words |
| `docs/learning-graph/faq-chatbot-training.json` | 120 records with id, category, Bloom level, difficulty, concepts, keywords, source links, example flag, word count. Answers keep math (as TeX) and code. |
| `docs/learning-graph/faq-quality-report.md` | Rubric scores, distributions, limitations, recommendations |
| `docs/learning-graph/faq-coverage-gaps.md` | 18 uncovered concepts, prioritized by Concept Impact Score |
| `mkdocs.yml` | 3 nav lines added (see above) |

## Results

| Metric | Value | Target |
|---|---|---|
| Questions | 120 | 40+ |
| Concept coverage | 94% (293/311) | 60%+ |
| Answers with examples | 74% (89/120) | 40%+ |
| Answers with links | 100% (120/120) | 60%+ |
| Average answer length | 170 words (113–243) | 100–300 |
| Anchor links | 0 | 0 |
| Broken internal links | 0 | 0 |
| Duplicate questions | 0 | 0 |
| Bloom's total deviation | 7.2% | ±15% |
| Estimated reading grade | 7.7 (heuristic) | college freshman |
| Rubric score | 100/100 | 75+ |

Bloom's distribution: Remember 21, Understand 39, Apply 31, Analyze 17, Evaluate 8, Create 4.

The rubric is saturated. The quality report's "Limitations of This Score" section explains what the 100 does and does not measure.

## Build Check

Ran `zensical build --strict` (per the project's switch from mkdocs to zensical). It aborted on 22 warnings, **all in `docs/stories/index.md` and `docs/stories/story-ideas.md`**: links to story pages that do not exist yet. Those files belong to separate story work, not this session. The FAQ and both reports produced no warnings, and the rendered `site/faq/index.html` shows 6 categories, 120 questions, 8 tables, 12 code blocks, and 89 math expressions with no unrendered Markdown.

## Items for the Author

1. **Review illustrative values that are new to the FAQ.** They are labeled as examples, but none come from the chapters: the classroom-air Fermi estimate, the caliper uncertainty example (152.34 ± 0.09 mm), the hypothetical 0.5 W servo draw, the sample verification report table, the 100 vs 98 rpm plot example, and the 2 g part weighing example.
2. **The stories pages block a strict build** until their linked pages are written or the links are removed.
3. **Chapter prose note, unrelated to the FAQ:** Chapter 14, line 69, says the Pico has no battery-backed clock "as far as I know (check the firmware notes)." That first-person hedge reads like a drafting note left in student-facing text.
4. **Next FAQ update:** add the critical gap, Digital Output (CIS 55), ideally together with Time Delay. See `faq-coverage-gaps.md`.

## Not Done

- Nothing was committed or deployed.
- The validation script lived in the session scratchpad and was not added to the repo. If you want repeatable FAQ validation, it could be added under `scripts/`.
