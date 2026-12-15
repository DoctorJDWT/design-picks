# Design Picks

**[Take the 10-pair blind test](https://doctorjdwt.github.io/design-picks/)**

Pick A, B, or Tie. Tap an image to enlarge it. Swipe toward your preferred design, or use the left, right and down (tie) arrow keys. Backspace undoes the previous vote before completion.

The final screen reveals the designs, your choices, and separate scores for components and full screens. Use Copy results or Share results to send your summary to a friend. The quiz does not transmit votes to a server or save them across reloads.

## Run locally

Open `docs/index.html` directly in a browser. All artwork, prompts, styling and logic are embedded. GitHub Pages serves the `docs` directory. No build or dependencies are required.

## Method (spoilers)

Each pair used the same creative brief and two passes per design: generation and a separate review. One workflow used default Astra; the other used Astra with a design skill and reference library. Review instructions and context size differed. The five full screens were selected for visual differences, not sampled randomly. This is a preference exercise, not a performance benchmark.

On each page load each workflow appears five times on the left, split two and three across the two categories. Restart keeps the current order. The key is embedded in the page, so avoid reading the source before voting. The private reference library is not included.

## Smoke test

Run `python test.py` and open the generated `test.html` locally. Check the browser console for PASS and 20 decoded images. The test simulates votes and resets; do not run it on an active ballot.
