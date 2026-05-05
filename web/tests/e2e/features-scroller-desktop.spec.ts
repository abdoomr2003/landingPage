import { test, expect } from "@playwright/test";

test.describe("Features Scroller - Desktop Pinned", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("pins the section when it reaches the top", async ({ page }) => {
    const scroller = page.locator("section#features");
    await scroller.scrollIntoViewIfNeeded();

    const initialBox = await scroller.boundingBox();
    if (!initialBox) throw new Error("Scroller not found");

    // Scroll down by 100px past the start
    await page.mouse.wheel(0, initialBox.y + 100);
    await page.waitForTimeout(500); // Wait for GSAP pin

    const pinnedBox = await scroller.boundingBox();
    // In pinned mode, GSAP wraps the element. 
    // We expect the y position to stay close to 0 if it's pinned to top.
    expect(pinnedBox?.y).toBeLessThanOrEqual(5); 
  });

  test("cycles through all 8 segments", async ({ page }) => {
    const scroller = page.locator("section#features");
    const indicator = page.locator(".tabular-nums").first();

    await scroller.scrollIntoViewIfNeeded();
    
    // Total scroll budget = 8 * viewportHeight
    const viewportHeight = page.viewportSize()?.height ?? 800;
    
    // Scroll through segments
    for (let i = 1; i <= 8; i++) {
      await expect(indicator).toHaveText(String(i).padStart(2, "0"));
      // Scroll by 1.2x viewport height to ensure crossing the 1/7 threshold
      await page.mouse.wheel(0, viewportHeight * 1.2);
      await page.waitForTimeout(500);
    }
  });
});
