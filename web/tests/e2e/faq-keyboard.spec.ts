import { test, expect } from "@playwright/test";

test.describe("FAQ Section A11y", () => {
  test("should be keyboard accessible", async ({ page }) => {
    await page.goto("/en#faq");
    await page.waitForTimeout(1000); // Wait for hydration

    // Get the first FAQ trigger (scoped to FAQ section to avoid picking up nav triggers)
    const firstTrigger = page.locator("#faq button[data-state]").first();
    await expect(firstTrigger).toBeVisible();

    // Direct click for baseline check, then try keyboard
    await firstTrigger.click();
    await expect(firstTrigger).toHaveAttribute("data-state", "open");
    
    // Collapse with Enter
    await firstTrigger.focus();
    await page.keyboard.press("Enter");
    await expect(firstTrigger).toHaveAttribute("data-state", "closed");

    // Expand with Space
    await page.keyboard.press("Space");
    await expect(firstTrigger).toHaveAttribute("data-state", "open");
  });
});
