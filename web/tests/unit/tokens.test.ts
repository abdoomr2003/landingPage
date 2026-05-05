import { describe, it, expect } from "vitest";
import config from "../../tailwind.config";

describe("Design Tokens", () => {
  it("should have correct brand colors", () => {
    const colors = config.theme?.extend?.colors as any;
    expect(colors?.brand?.primary).toBe("#3B82F6");
    expect(colors?.brand?.accent).toBe("#10B981");
    expect(colors?.brand?.navy).toBe("#0F172A");
  });

  it("should have correct surface colors", () => {
    const colors = config.theme?.extend?.colors as any;
    expect(colors?.surface?.default).toBe("#FFFFFF");
    expect(colors?.surface?.subtle).toBe("#F8FAFC");
    expect(colors?.surface?.inverted).toBe("#0F172A");
  });
});
