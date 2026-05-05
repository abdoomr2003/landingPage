import { test, expect } from "@playwright/test";

test.describe("Features Scroller - Keyboard Focus", () => {
  test("flips to static mode when tabbing into a segment", async ({ page }) => {
    page.on("console", msg => console.log(`BROWSER: ${msg.text()}`));
    await page.goto("/");
    
    // Find the scroller and scroll to it
    const scroller = page.locator("section#features");
    await scroller.scrollIntoViewIfNeeded();

    // Pinned mode has a StepIndicator. 
    await expect(page.locator(".tabular-nums").first()).toBeVisible();

    await scroller.focus();

    // Focus the first button inside the scroller
    const firstButton = page.getByRole("button", { name: /Learn More/i }).first();
    await firstButton.focus();

    // Now it should flip to static mode (StepIndicator should disappear)
    await expect(page.locator(".tabular-nums").first()).not.toBeVisible();
  });
});
