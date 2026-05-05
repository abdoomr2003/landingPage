import { test, expect } from "@playwright/test";

test.describe("Unknown Locale", () => {
  test("should redirect unknown locale to default /en", async ({ page }) => {
    await page.goto("/fr");
    await expect(page).toHaveURL(/\/en/);
  });
});
