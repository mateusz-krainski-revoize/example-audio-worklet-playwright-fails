import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3300);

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
