# Design Picks

**[Take the 10-pair blind test](https://doctorjdwt.github.io/design-picks/)**

Pick A, B, or Tie. Tap an image to enlarge it. Swipe toward your preferred design, or use the left, right and down (tie) arrow keys. Backspace undoes the previous vote before completion.

The final screen reveals the designs, your choices, and separate scores for components and full screens. Copy or share your summary with a friend. On the hosted quiz, only **Submit my 10 votes** sends your choices to the quiz owner. The database records the ten normalized choices, quiz version, UTC timestamp and random ballot ID. Cloudflare uses the request IP for rate limiting; the ballot table stores no IPs. Repeat submissions of the same receipt count once. This counts ballots, not unique people. Refreshing clears your local choices, not submitted data.

## Private reports

In Cloudflare D1, open `design-picks-results` and run `SELECT * FROM daily;` or `SELECT * FROM by_question;` in Console. Daily percentages include ties. The public Worker accepts submissions only. `schema.sql` defines the private views; `ballots.mjs` and `wrangler.toml` deploy separately from Pages. Change the endpoint version and stored version when changing the questions.

## Run locally

Open `docs/index.html` directly in a browser. All artwork, prompts, styling and logic are embedded. GitHub Pages serves the `docs` directory. No build or dependencies are required.

## Method (spoilers)

Each pair used the same creative brief and two passes per design: generation and a separate review. One workflow used default Astra; the other used Astra with a design skill and reference library. Review instructions and context size differed. The five full screens were selected for visual differences, not sampled randomly. This is a preference exercise, not a performance benchmark.

On each page load each workflow appears five times on the left, split two and three across the two categories. Restart keeps the current order. The key is embedded in the page, so avoid reading the source before voting. The private reference library is not included.

## Smoke test

Run `python test.py` and open the generated `test.html` locally. Check the browser console for PASS and 20 decoded images. The test simulates votes and resets; do not run it on an active ballot.
