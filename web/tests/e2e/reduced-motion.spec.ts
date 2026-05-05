import { test, expect } from "@playwright/test";

test.describe("Reduced Motion Support", () => {
  test("should render sections without animations when reduced motion is preferred", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    // Intercept network requests to ensure framer-motion is not being used or at least not animating
    // Actually, RevealOnView skips framer-motion in reduced motion.
    
    await page.goto("/en");

    // All sections should be visible immediately (opacity 1)
    const sections = ["hero", "features", "how-it-works", "doctors", "for-clinics", "faq", "final-cta"];

    for (const id of sections) {
      const section = page.locator(`section#${id}`);
      await expect(section).toBeVisible();
      
      // In reduced motion, RevealOnView should render the child statically with opacity 1
      // instead of starting at opacity 0.
      const content = section.locator("div").first(); 
      const opacity = await content.evaluate((el) => window.getComputedStyle(el).opacity);
      expect(opacity).toBe("1");
    }
  });
});
