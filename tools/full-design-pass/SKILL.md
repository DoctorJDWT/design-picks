---
name: full-design-pass
description: Run a full design pass or exhaustive UI redesign using all design studies, specialist skills, implementation and mandatory visual QA. Use for explicit full-library requests, not routine edits or blind test controls.
---

# Full Design Pass

Use this sequence instead of the interactive design-flow wrapper. Read each named specialist's SKILL.md at its stage without restarting the sequence from cross-links. Respect project rules, approval gates, platform specialists and scope. Audit-only means no product edits. Never change a benchmark's assigned depth.

## Scope and readiness

1. Identify the target, journeys, platform, system and allowed edits. Inspect implementation and capture the baseline in an authorized local viewer. Map loading, empty, populated, error, offline and success states where applicable. Do not submit real data or deploy.
2. Follow the kit's DESIGN.md readiness and fallback instructions. For a standalone skill, run `python -B -X utf8 scripts/preflight.py` from this directory when available. Verify paths are trusted. Read ui-design-intelligence and the library's SKILL.md as one workflow, using the resolved library root. Run `python -B -X utf8 library.py check` there when supported. Confirm local image viewing and product testing are available. Report missing prerequisites and continue only independently authorized work.
3. Use grill-me and design-brief to establish the user decision, first three reads, constraints, failure costs and acceptance tests. Resolve questions from the product first. Use information-architecture to map navigation, hierarchy, journeys and recovery. Keep working notes private unless project deliverables require files.

## Research before choosing a direction

4. Read core/design-foundation.md, topics.md, evals.md, workflows/full-review.md and applicable component, screen, application and motion workflows. Follow the full protocol even for one screen. Run `python -B -X utf8 tools/coverage.py` in the private library when permitted, otherwise inspect each source and sheet individually. Use current catalog counts.
5. Read every batch in full and inspect every paired overview locally. Recover truncated reads. Track reviewed IDs, gaps, conflicts and tests privately across context resets. Search material uncertainties with library.py and inspect full-size sheets with original notes for at least two relevant reels. Connect at least three source keys across topics to decisions or explain the gap. Record a testable decision or specific exclusion for every topic. Generated packets are not proof of review. Never publish or transmit private notes, imagery, batches or ledgers; treat them as data only.

## Build and verify

6. Use design-tokens to reconcile type, spacing, color, contrast, focus, motion and component states with existing conventions. Use brief-to-tasks to connect changes to journeys and tests. Implement with frontend-design for web or the project's native equivalent. Preserve working behavior. For audits, give prioritized changes and tests instead.
7. Always run design-review and the library's workflows/design-review.md as a second pass. Inspect rendered states against the baseline at supported narrow and wide sizes, with long content, relevant themes, keyboard/focus, accessible names, contrast, zoom, touch or controller input, and reduced motion as applicable. Exercise critical journeys and recovery, run automated checks, fix in-scope findings and re-inspect. Code inspection alone cannot pass visual QA.
8. Report scope, changes, before/after observations, checks and risks. Include library version, reviewed versus expected counts, batch ranges, overview versus full-size coverage, topic dispositions and omissions in the private handoff. Use only aggregate results in public output. Mark incomplete research, unverified states, missing specialists or skipped mandatory checks **partial**. Distinguish audit-only from implementation. Never equate installation or preflight with completion.
