import { test, expect } from "@playwright/test";

test.describe("Features Scroller - Mobile Fallback", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test("does not pin on mobile", async ({ page }) => {
    await page.goto("/");
    const scroller = page.locator("section#features");
    await scroller.scrollIntoViewIfNeeded();

    const initialBox = await scroller.boundingBox();
    if (!initialBox) throw new Error("Scroller not found");

    // Scroll down
    await page.mouse.wheel(0, 500);
    await page.waitForTimeout(500);

    const currentBox = await scroller.boundingBox();
    // On mobile, the section should move up naturally with scroll.
    // So its y should decrease by the scroll amount.
    expect(currentBox?.y).toBeLessThan(initialBox.y - 400);
  });

  test("shows all segments as normal flow", async ({ page }) => {
    await page.goto("/");
    const scroller = page.locator("section#features");
    // Check that multiple segments are in DOM and visible
    const segments = scroller.locator("h3"); // FeatureBlock uses h3
    await expect(segments).toHaveCount(8);
  });
});
