## Playwright AudioWorklet Regression Repro

This project provides a minimal HTML + JavaScript example that consistently hits
`audioContext.audioWorklet.addModule(MICROPHONE_WORKLET_URL)` and demonstrates
the regression observed in Playwright `@playwright/test@1.55.x`.

The same code path succeeds when run with Playwright `1.54.1`, so you can use
this repository to compare both behaviours quickly.

### Prerequisites

- Node.js 22 or newer (Playwright requires modern runtimes)

### Install & reproduce (current Playwright version)

```bash
npm install
npm run test
```

The bundled `playwright.config.ts` launches Chromium with fake microphone input
and grants the microphone permission so the test can exercise the full audio
worklet flow. With the default dependency (`@playwright/test@1.55.x`) the test
should fail when it reaches `audioWorklet.addModule`.

### Verify with the previous Playwright release (1.54.1)

To confirm that the issue is a regression:

1. Edit `package.json` and change `"@playwright/test": "1.55.1"` to
   `"@playwright/test": "1.54.1"`.
2. Reinstall dependencies to pick up the downgraded version:

   ```bash
   npm install
   ```

3. Re-run the tests:

   ```bash
   npm run test
   ```

With Playwright `1.54.1` the test should pass, confirming the regression.

### Project structure

- `public/index.html` – vanilla UI that requests microphone access, creates an
  `AudioContext`, loads the worklet module, and logs each step.
- `public/microphone-worklet.js` – lightweight `AudioWorkletProcessor` that
  posts microphone samples back to the main thread.
- `server.js` – tiny static file server used by Playwright during the test run.
- `tests/worklet-fails.spec.ts` – single Playwright test asserting that the
  worklet module loads successfully.
