# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a learning/practice Playwright test repo (plain JavaScript, CommonJS, no build step, no TypeScript). Tests exercise both real third-party sites (jbhifi.co.nz, orangehrmlive.com demo, google.com, wikipedia.org) and a couple of local unit-style tests for `utils.js`.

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

## Architecture / layout

- `playwright.config.js` — `testDir: './tests'`, runs against chromium, firefox, and webkit projects, `fullyParallel: true`, HTML reporter, trace on first retry.
- `tests/*.spec.js` — all test files live flat in `tests/`, no subfolders, no shared fixtures/page-objects yet. Each file is self-contained.
- `utils.js` (repo root) — plain CommonJS helper module (currently exports `parseDate`), imported by `tests/utils.spec.js` via relative path (`require('../utils')`). This is the only non-test source file; if more helpers are added, follow the same pattern (root-level `.js`, `module.exports`).

## Important gotchas in this repo

- **`test.only` in `tests/googl.spec.js`**: Playwright Test treats `test.only` globally — as long as it's present, a bare `npx playwright test` run will execute *only* that test and skip every other file. Check for stray `test.only`/`test.describe.only` before assuming a full-suite run actually covered everything.
- **Two files bypass the test runner entirely**: `tests/wikitrial.spec.js` (and previously `hello-playwright.spec.js`, now fixed) use `require('playwright')` with a self-invoking `async` IIFE and manual `chromium.launch()`/`browser.close()`, instead of `require('@playwright/test')`'s `test()`/`page` fixture. When picked up by `npx playwright test`, these report "No tests found" for that file but still execute their IIFE as a module-load side effect, racing against the runner's shutdown and typically crashing with `Target page, context or browser has been closed`. If asked to fix a script like this, convert it to a `test('...', async ({ page }) => { ... })` block and drop the manual browser/context lifecycle — the `page` fixture (chosen per the `projects` list in `playwright.config.js`) already manages that.
- Several tests target live external sites with brittle locators (JB Hi-Fi search results, product names/prices). These will break whenever the site's markup, copy, or search results change — failures there aren't necessarily a regression in this repo.
- Screenshots (`dashboard.png`, `login_error.png`, `matrix.png`) and `videos/` are written to the repo root / root-level folders by several tests, not to `test-results/`. They are not covered by `.gitignore`.
