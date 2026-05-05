import { test, expect } from "@playwright/test";

test.describe("Landing Page Sections", () => {
  test("should render all sections in order", async ({ page }) => {
    await page.goto("/en");

    // Sections list in order including patient, admin, and faq
    const sections = ["hero", "features", "how-it-works", "doctors", "for-clinics", "faq", "final-cta"];

    for (const id of sections) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeVisible();
    }

    // Verify ordering by checking Y positions
    const offsets = await Promise.all(
      sections.map(async (id) => {
        const box = await page.locator(`section#${id}`).boundingBox();
        return box?.y ?? 0;
      })
    );

    for (let i = 0; i < offsets.length - 1; i++) {
      expect(offsets[i]).toBeLessThan(offsets[i + 1]!);
    }
  });

  test("should render doctor cards with expected content", async ({ page }) => {
    await page.goto("/en");
    const doctorSection = page.locator("section#doctors");
    
    // Check for at least 3 cards
    const cards = doctorSection.locator(".border-border.bg-surface-default"); 
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(3);

    // Check for verified badge icon (CheckCircle2)
    const verifiedBadge = doctorSection.locator("svg.text-brand-accent").first();
    await expect(verifiedBadge).toBeVisible();
  });

  test("should render admin portal with navy tone", async ({ page }) => {
    await page.goto("/en");
    const adminSection = page.locator("section#for-clinics");
    await expect(adminSection).toBeVisible();
    await expect(adminSection).toHaveClass(/bg-brand-navy/);
    
    // Check for admin screenshot
    const browserFrame = adminSection.locator("img[alt*='Admin']");
    await expect(browserFrame).toBeVisible();
  });
});
