import { describe, it, expect } from "vitest";
import { segments } from "../../src/components/animations/timeline-config";
import fs from "fs";
import path from "path";
import enMessages from "../../src/i18n/messages/en.json";
import arMessages from "../../src/i18n/messages/ar.json";

describe("Timeline Config", () => {
  it("has dense zero-based ordering", () => {
    segments.forEach((segment, index) => {
      expect(segment.order).toBe(index);
    });
  });

  it("patient segments precede admin segments with no interleaving", () => {
    let seenAdmin = false;
    segments.forEach((segment) => {
      if (segment.portal === "admin") {
        seenAdmin = true;
      } else {
        expect(seenAdmin).toBe(false);
      }
    });
  });

  it("every imageSrc exists under web/public/", () => {
    segments.forEach((segment) => {
      const fullPath = path.join(process.cwd(), "public", segment.imageSrc);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });

  it("every i18nKey resolves in both en and ar bundles", () => {
    const resolveKey = (obj: any, key: string) => {
      return key.split(".").reduce((o, i) => o?.[i], obj);
    };

    segments.forEach((segment) => {
      const enValue = resolveKey(enMessages, segment.i18nKey);
      const arValue = resolveKey(arMessages, segment.i18nKey);

      expect(enValue).toBeDefined();
      expect(arValue).toBeDefined();
    });
  });
});
