import { test, expect } from "@playwright/test";

test.describe("Bundle Performance - Lazy Loading", () => {
  test("should not load GSAP on initial page load but load it on scroll", async ({ page }) => {
    // 1. Intercept network requests to track GSAP loading
    const gsapRequests: string[] = [];
    page.on("request", (request) => {
      if (request.url().includes("gsap")) {
        gsapRequests.push(request.url());
      }
    });

    // 2. Go to homepage
    await page.goto("/");

    // 3. Assert GSAP is NOT loaded yet
    // We expect 0 requests initially because it's dynamic imported in FeaturesScroller
    expect(gsapRequests.length).toBe(0);

    // 4. Scroll to Features section to trigger dynamic import
    const featuresSection = page.locator("section#features");
    await featuresSection.scrollIntoViewIfNeeded();

    // 5. Wait for GSAP to load
    await page.waitForResponse((response) => response.url().includes("gsap"));

    // 6. Assert GSAP IS now loaded
    expect(gsapRequests.length).toBeGreaterThan(0);
  });
});
