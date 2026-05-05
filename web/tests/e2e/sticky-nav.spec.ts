import { test, expect } from "@playwright/test";

test.describe("Sticky Navigation", () => {
  test("should land section below sticky nav when navigating via hash", async ({ page }) => {
    await page.goto("/en");
    
    const nav = page.locator("header");
    const navHeight = (await nav.boundingBox())?.height ?? 64;

    // Click a nav link
    await page.getByRole("link", { name: /Features/i }).first().click();
    
    // Wait for scroll to settle
    await page.waitForTimeout(2000);

    const section = page.locator("section#features");
    const sectionBox = await section.boundingBox();
    
    if (sectionBox) {
      // With scroll-margin-top: 64px (h-16), the section top should land at y=64
      // relative to the viewport.
      expect(Math.abs(sectionBox.y - navHeight)).toBeLessThanOrEqual(5);
    }
  });

  test("should toggle background on scroll past hero", async ({ page }) => {
    await page.goto("/en");
    // Wait for hydration
    await page.waitForTimeout(1000);
    const nav = page.locator("header");

    // Scroll past hero
    const hero = page.locator("section#hero");
    const heroBox = await hero.boundingBox();
    if (heroBox) {
      await page.evaluate((height) => window.scrollTo(0, height + 100), heroBox.height);
      await page.waitForTimeout(1000);
      
      // Now solid
      await expect(nav).toHaveClass(/bg-surface-default/);
    }
  });
});
