# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a learning/practice repo (plain JavaScript, CommonJS, no build step, no TypeScript) combining two unrelated things:

1. A Playwright test suite exercising real third-party sites (jbhifi.co.nz, orangehrmlive.com demo, google.com, wikipedia.org) plus a couple of local unit-style tests for `utils.js`.
2. A handful of standalone Node scripts at the repo root (`index.js`, `index2.js`, `currentconditions.js`, `winddirection.js`) that call public weather/crypto APIs and print a `console.table`. These are run directly with `node <file>.js` — they are not part of the Playwright suite and are not picked up by `npx playwright test`.

## Commands

```bash
# Run the full suite (all browsers configured in playwright.config.js)
npx playwright test

# Run a single file
npx playwright test tests/login.spec.js

# Run against one browser only
npx playwright test --project=chromium

# Run a single test by name
npx playwright test -g "Valid login"

# View the HTML report after a run
npx playwright show-report
```

There is no lint, build, or `npm test` script defined in `package.json` (the `scripts` block is empty) — always invoke `playwright test` directly via `npx`.

```bash
# Run a standalone API script (each is independent, no args)
node index.js              # top 5 crypto prices (USD) via CoinGecko
node index2.js             # top 5 crypto prices (AUD) via CoinGecko
node currentconditions.js  # current weather for Wellington, NZ via Open-Meteo
node winddirection.js      # current wind direction for Wellington, NZ via Open-Meteo
```

## Architecture / layout

- `playwright.config.js` — `testDir: './tests'`, runs against chromium, firefox, and webkit projects, `fullyParallel: true`, HTML reporter, trace on first retry.
- `tests/*.spec.js` — all test files live flat in `tests/`, no subfolders, no shared fixtures/page-objects yet. Each file is self-contained.
- `utils.js` (repo root) — plain CommonJS helper module (currently exports `parseDate`), imported by `tests/utils.spec.js` via relative path (`require('../utils')`). This is the only non-test source file; if more helpers are added, follow the same pattern (root-level `.js`, `module.exports`).
- `index.js`, `index2.js`, `currentconditions.js`, `winddirection.js` (repo root) — one-off scripts, not modules. Each hardcodes its own API URL and query params (CoinGecko `vs_currency`, or Open-Meteo `latitude`/`longitude`/`current=`) at the top of the file, fetches with the native `fetch` (no dependencies, Node 20+), and prints results via `console.table`. `currentconditions.js` and `winddirection.js` both hit Open-Meteo for Wellington, NZ (hardcoded lat/lon `-41.2865, 174.7762`) but are independent, non-DRY files — there's no shared fetch helper between them yet.
- `Prompts/prompt notes.txt` — a running log of the prompts used to build the scripts above; useful for seeing the intent/history behind a given script's constraints (e.g. "no dependencies", "single file").

## Important gotchas in this repo

- **`test.only` in `tests/googl.spec.js`**: Playwright Test treats `test.only` globally — as long as it's present, a bare `npx playwright test` run will execute *only* that test and skip every other file. Check for stray `test.only`/`test.describe.only` before assuming a full-suite run actually covered everything.
- **Two files bypass the test runner entirely**: `tests/wikitrial.spec.js` (and previously `hello-playwright.spec.js`, now fixed) use `require('playwright')` with a self-invoking `async` IIFE and manual `chromium.launch()`/`browser.close()`, instead of `require('@playwright/test')`'s `test()`/`page` fixture. When picked up by `npx playwright test`, these report "No tests found" for that file but still execute their IIFE as a module-load side effect, racing against the runner's shutdown and typically crashing with `Target page, context or browser has been closed`. If asked to fix a script like this, convert it to a `test('...', async ({ page }) => { ... })` block and drop the manual browser/context lifecycle — the `page` fixture (chosen per the `projects` list in `playwright.config.js`) already manages that.
- Several tests target live external sites with brittle locators (JB Hi-Fi search results, product names/prices). These will break whenever the site's markup, copy, or search results change — failures there aren't necessarily a regression in this repo.
- Screenshots (`dashboard.png`, `login_error.png`, `matrix.png`) and `videos/` are written to the repo root / root-level folders by several tests, not to `test-results/`. `*.png` and `/videos/` are excluded via `.gitignore`, so these are safe to regenerate but won't show up in `git status`.
- **AccuWeather's API is not usable without a key**: despite being described as having a free "Core Weather" tier, every AccuWeather endpoint (including locations search) returns `401 Unauthorized` without a registered `apikey` query param — confirmed by testing, not assumed. `currentconditions.js` and `winddirection.js` use Open-Meteo instead, which is genuinely keyless. Don't reach for AccuWeather for a no-key script; use Open-Meteo (`https://api.open-meteo.com/v1/forecast`) or another confirmed-keyless API.
- Feature work on the weather scripts has been happening on branches named `feature/<script>.js` / `testing/<script>.js` (e.g. `testing/currentconditons.js`, `feature/currentconditons.js` — note the typo "conditons" is baked into these branch names) rather than directly on `main`.
