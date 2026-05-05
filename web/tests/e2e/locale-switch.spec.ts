import { test, expect } from "@playwright/test";

test.describe("Locale Switching", () => {
  test("should switch between English and Arabic via Nav and Footer", async ({ page }) => {
    // 1. Visit /en
    await page.goto("/en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    
    // 2. Switch to Arabic via Nav
    const navSwitcherTrigger = page.locator("header").getByRole("button", { name: /English/i });
    await navSwitcherTrigger.click();
    
    // Wait for the dropdown content and click Arabic
    const arabicLink = page.getByRole("link", { name: "العربية" });
    await arabicLink.waitFor({ state: "visible" });
    await arabicLink.click({ force: true });
    
    await expect(page).toHaveURL(/\/ar/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

    // 3. Switch back to English via Footer
    const footerSwitcherTrigger = page.locator("footer").getByRole("button", { name: "العربية" });
    await footerSwitcherTrigger.click();
    
    const englishLink = page.getByRole("link", { name: "English" });
    await englishLink.waitFor({ state: "visible" });
    await englishLink.click({ force: true });

    await expect(page).toHaveURL(/\/en/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });
});
