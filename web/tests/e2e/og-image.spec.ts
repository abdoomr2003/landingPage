import { test, expect } from "@playwright/test";

test.describe("SEO & OG Images", () => {
  test("should have proper OG metadata in HTML", async ({ page }) => {
    await page.goto("/en");
    
    const title = await page.title();
    expect(title).toContain("Tabibi");

    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute("content");
    expect(ogTitle).toBe(title);

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(ogImage).toContain("/api/og");
    expect(ogImage).toContain(encodeURIComponent(title));
  });

  test("should generate valid OG image from API", async ({ request }) => {
    const response = await request.get("/api/og?title=Test%20Title&locale=en");
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toBe("image/png");
    
    // Check cache headers
    const cacheControl = response.headers()["cache-control"];
    expect(cacheControl).toContain("public");
    expect(cacheControl).toContain("immutable");
    expect(cacheControl).toContain("s-maxage=86400");
  });

  test("should have robots.txt and sitemap.xml", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBe(true);
    expect(await robots.text()).toContain("Sitemap:");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain("<loc>");
    expect(await sitemap.text()).toContain("xhtml:link");
  });
});
