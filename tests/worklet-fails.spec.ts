import { test, expect } from "@playwright/test";

test("audio worklet module loads without error", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /start/i }).click();

  const logOutput = page.locator("#log");
  await expect(logOutput).toContainText("Worklet module loaded");
});
