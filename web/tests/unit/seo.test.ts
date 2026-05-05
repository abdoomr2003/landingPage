import { describe, it, expect } from "vitest";
import { buildMetadata } from "../../src/lib/seo";

describe("SEO Metadata Helper", () => {
  it("should return default metadata when no props are provided", () => {
    const metadata = buildMetadata();
    expect(metadata.title).toBe("Tabibi · Find and book trusted doctors");
    expect(metadata.description).toBe("Tabibi is the easiest way to find and book appointments with the best doctors in your area.");
  });

  it("should throw RangeError if description is too long", () => {
    const longDescription = "a".repeat(161);
    expect(() => buildMetadata({ description: longDescription })).toThrow(RangeError);
  });

  it("should generate correct canonical and alternate URLs", () => {
    const metadata = buildMetadata({ path: "/test", locale: "en" });
    const alternates = metadata.alternates as any;
    expect(alternates.canonical).toContain("/en/test");
    expect(alternates.languages.en).toContain("/en/test");
    expect(alternates.languages.ar).toContain("/ar/test");
  });

  it("should generate correct OG image URL with encoding", () => {
    const title = "Doctor's Office";
    const metadata = buildMetadata({ title, locale: "en" });
    const ogImage = (metadata.openGraph?.images as any)[0].url;
    expect(ogImage).toContain(encodeURIComponent(title));
  });

  it("should support noIndex flag", () => {
    const metadata = buildMetadata({ noIndex: true });
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
