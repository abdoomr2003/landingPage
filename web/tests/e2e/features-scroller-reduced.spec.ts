import { test, expect } from "@playwright/test";

test.describe("Features Scroller - Reduced Motion", () => {
  test("uses static fallback when reduced-motion is preferred", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    
    // Pinned mode has a StepIndicator. Static mode does not.
    const indicator = page.locator("[aria-hidden='true']").filter({ hasText: "01" });
    await expect(indicator).not.toBeVisible();

    // Feature blocks should be visible in flow
    const scroller = page.locator("section#features");
    const segments = scroller.locator("h3");
    await expect(segments).toHaveCount(8);
  });
});
