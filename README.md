# Design Picks

**[Take the 10-pair blind test](https://doctorjdwt.github.io/design-picks/)**

Pick A, B, or Tie. Tap an image to enlarge it. Swipe toward your preferred design, or use the left, right and down (tie) arrow keys. Backspace undoes the previous vote before completion.

The final screen reveals the designs, your choices, and separate scores for components and full screens. Copy or share your summary with a friend. On the hosted quiz, only **Submit my 10 votes** sends your choices to the quiz owner. The database records the ten normalized choices, quiz version, UTC timestamp and random ballot ID. Cloudflare uses the request IP for rate limiting; the ballot table stores no IPs. Repeat submissions of the same receipt count once. This counts ballots, not unique people. Refreshing clears your local choices, not submitted data.

## Private reports

Open `/admin` on the ballot Worker with HTTP Basic username `admin` and the private Worker secret `ADMIN_KEY`. Use a private browser window and close it when done to clear cached credentials. The CSV and report both require authentication. Never put credentials in links or the public repository. Rotate the password using `wrangler secret put ADMIN_KEY`. Run `node analytics.test.mjs` with Node 24 to check the report against synthetic SQLite data.

In Cloudflare D1, open `design-picks-results` and run `SELECT * FROM daily;` or `SELECT * FROM by_question;` in Console. Daily percentages include ties. The public Worker accepts submissions only. `schema.sql` defines the private views; `ballots.mjs` and `wrangler.toml` deploy separately from Pages. Change the endpoint version and stored version when changing the questions.

## Run locally

Open `docs/index.html` directly in a browser. All artwork, prompts, styling and logic are embedded. GitHub Pages serves the `docs` directory. No build or dependencies are required.

## Method (spoilers)

Round `duo-v2-01` uses ten new briefs, five components and five full screens. Each pair used two separate Astra sessions with the same creative brief, a draft and a self-review. One used default Astra; the other used UI Design Intelligence 2.0 at normal task depth. Sessions shared a filesystem, not conversation history. Four agents reported initial directory listings; none reported viewing competing designs. Time and context were not matched. This measures preference, not task performance.

The current questionnaire submits to `/v2`. Older tabs still submit to `/v1` as `mixed-v1`. The private dashboard defaults to the current round; choose Original round to view or export historical results. Never combine results across these different prompts.

On each page load each workflow appears five times on the left, split two and three across the two categories. Restart keeps the current order. The key is embedded in the page, so avoid reading the source before voting. The private reference library is not included.

## Design workflow for any agent

Start with [DESIGN.md](DESIGN.md). No Codex installation is needed. Give your agent this prompt, replacing both paths:

> Read `/path/to/Design-Kit/DESIGN.md` and perform a full design pass on `/path/to/my-project`. Verify the rendered result and report any gaps.

For a public-only review, point to this checkout's `DESIGN.md` instead. For full research, privately transfer and extract `Design-Kit.zip` **outside** any repo, preferably beside this checkout. The extracted `Design-Kit` works by itself. Otherwise set `DESIGN_KIT_ROOT` to that folder or supply its path. No package manager is required for Markdown mode. Keep private data off hosted services. The optional `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` and Cursor rule point to the same guide; direct prompting works without discovery. Do not replace existing project instructions.

### Optional legacy Codex installation

`tools/full-design-pass` is a portable orchestration skill, independent of the quiz. Install it alongside the specialist skills listed in its `scripts/preflight.py`. From this checkout in PowerShell:

```powershell
if (-not $env:CODEX_HOME) { throw 'Set CODEX_HOME first' }
$target = Join-Path $env:CODEX_HOME 'skills/full-design-pass'
if (Test-Path $target) { throw 'Skill already installed; review before replacing' }
Copy-Item -Recurse tools/full-design-pass $target
python -B -X utf8 "$target/scripts/preflight.py"
```

Use Python 3.11 with Pillow and an authorized local UI Design Intelligence installation with its sibling source catalog. The installed launcher supplies the library path; set `UI_DESIGN_INTELLIGENCE_ROOT` to override it. The private resources and specialist skills are not distributed here. Keep them outside this repository. A clone alone cannot perform exhaustive research.

In a fresh session in the target project, ask: `Use $full-design-pass on the checkout journey. Implement the changes and verify the rendered result.` For review without changes, specify `audit only`. This workflow is not for the quiz's controlled comparisons.

## Smoke test

Run `python test.py` and open the generated `test.html` locally. Check the browser console for PASS and 20 decoded images. The test simulates votes and resets; do not run it on an active ballot.
