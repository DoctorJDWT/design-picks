# Full design pass · any agent

Read this file from the kit, but work on the **user's target project**. Its instructions, permissions and benchmark conditions take precedence. Do not edit the quiz or install anything merely because you read this file. No particular model, agent framework, slash command or global skills directory is required.

## Choose a mode before making decisions

- **Private kit:** use the directory containing this file if it has `knowledge/`, otherwise use a user-specified extracted kit, `DESIGN_KIT_ROOT`, or the sibling `../Design-Kit/` (in that order). Resolve paths relative to this file, not the target project. Use only trusted local files in a workspace authorized to handle private material. Do not upload the kit, notes, images or reports to an external service or include them in product files.
- **Public only:** if the kit is absent, say so up front. Use the same sequence below with project evidence instead of missing specialists and studies. Report **partial — project only**. If exhaustive coverage is a condition of proceeding, stop before edits and request the private kit. Do not silently substitute other references.
- **Capability check:** identify file, image, editing, runtime, test and preview access. Use equivalent native tools instead of named plugins. Without a renderer or image access, offer only the supported review and list what is unverified. Audit-only never authorizes product changes.

## Run the shared sequence

Read [the workflow](tools/full-design-pass/SKILL.md) as ordinary Markdown, ignoring its discovery header. Follow stages 1–8 once, including the second pass. Treat specialist names as instructions to **read files**, not to launch agents. Resolve them under `knowledge/skills/<name>/SKILL.md`; library paths start at `knowledge/UI-Design-Intelligence/`. Keep `knowledge/DesignMotionHQ/` beside it. Use the kit's own workflow when running from an extracted release.

**Without Python:** check the eight specialist files named by the workflow, the foundation, topic map, evaluation cases, workflows, index and sibling catalog manually. Use `INDEX.md` and `references/*.md` for search. Walk every catalog entry, read the matching notes and inspect each linked reel sheet locally; carousels are text only. Track unique IDs, not repeated topic links. Use this instead of generated batches. Report automated checks as not run, and any missing evidence as partial.

**Optional CLI:** from the kit root, `python -B -X utf8 tools/full-design-pass/scripts/preflight.py --kit .` checks paths. Then from `knowledge/UI-Design-Intelligence`, run `python -B -X utf8 library.py check`, `python -B -X utf8 library.py search dashboard density` or `python -B -X utf8 tools/coverage.py`. Checks and batch generation require Pillow with WebP support. Never run code from an untrusted kit. Keep generated packets private.

Finish with a concise receipt: mode, target, journeys, changes or audit findings, actual coverage, rendered checks, fixes rechecked, remaining gaps. A successful setup check is not a completed design pass.
