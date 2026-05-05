import { test, expect } from "@playwright/test";

test.describe("Features Scroller - RTL Mirroring", () => {
  test("indicator is mirrored on /ar", async ({ page }) => {
    await page.goto("/ar");
    const indicator = page.locator(".tabular-nums").first().locator(".."); // Parent of the text
    
    // In LTR (default), indicator is on the right (end-8)
    // In RTL, end-8 is on the left.
    const box = await indicator.boundingBox();
    const viewportWidth = page.viewportSize()?.width ?? 1280;
    
    // Indicator should be on the left half of the screen in RTL
    expect(box?.x).toBeLessThan(viewportWidth / 2);
  });

  test("scroll through segments works in RTL", async ({ page }) => {
    await page.goto("/ar");
    const scroller = page.locator("section#features");
    await scroller.scrollIntoViewIfNeeded();

    const indicator = page.locator(".tabular-nums").first();
    await expect(indicator).toHaveText("01");

    await page.mouse.wheel(0, 1000);
    await page.waitForTimeout(500);
    
    const text = await indicator.textContent();
    expect(Number(text)).toBeGreaterThan(1);
  });
});
