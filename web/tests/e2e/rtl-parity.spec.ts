import { test, expect } from "@playwright/test";

const viewports = [
  { width: 375, height: 667, name: "mobile" },
  { width: 768, height: 1024, name: "tablet" },
  { width: 1280, height: 800, name: "desktop" },
  { width: 1536, height: 960, name: "large-desktop" },
];

test.describe("RTL Parity and Overflow", () => {
  for (const viewport of viewports) {
    test(`should have no horizontal overflow on /ar at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto("/ar");

      // Wait for everything to load
      await page.waitForLoadState("networkidle");

      // Check for horizontal overflow
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(overflow).toBe(false);

      // Check that Arabic text is rendered (not placeholders)
      const heroHeading = page.locator("h1");
      await expect(heroHeading).toBeVisible();
      const text = await heroHeading.textContent();
      // Simple check for Arabic characters
      expect(text).toMatch(/[\u0600-\u06FF]/);
    });
  }
});
