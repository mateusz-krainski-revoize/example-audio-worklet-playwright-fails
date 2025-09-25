import { defineConfig, devices } from "@playwright/test";
import playwrightPkg from "@playwright/test/package.json" assert { type: "json" };

const PORT = Number(process.env.PORT ?? 3300);

console.log(`Playwright version (config): ${playwrightPkg.version}`);

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    permissions: ["microphone"],
    launchOptions: {
      args: [
        "--use-fake-device-for-media-stream",
        "--use-fake-ui-for-media-stream",
      ],
    },
    trace: "on-first-retry",
  },
  webServer: {
    command: `PORT=${PORT} node server.js`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});
