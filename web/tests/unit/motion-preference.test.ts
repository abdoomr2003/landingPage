import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useMotionPreference } from "../../src/lib/motion";

describe("useMotionPreference", () => {
  const mockMatchMedia = (matches: boolean) => {
    return vi.fn().mockImplementation((query) => ({
      matches: query.includes(matches ? "reduce" : "no-preference") || 
               query.includes(matches && query.includes("max-width") ? "768" : "9999"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  };

  beforeEach(() => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query) => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));
  });

  it("returns animated when all signals are false", () => {
    const { result } = renderHook(() => useMotionPreference());
    // After hydration/effects
    expect(result.current.mode).toBe("animated");
    expect(result.current.signals.reducedMotion).toBe(false);
  });

  it("forces static when reduced-motion is detected", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query) => ({
      matches: query.includes("reduce"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));

    const { result } = renderHook(() => useMotionPreference());
    expect(result.current.mode).toBe("static");
    expect(result.current.signals.reducedMotion).toBe(true);
  });

  it("forces static when viewport is below breakpoint", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockImplementation((query) => ({
      matches: query.includes("max-width: 768px"),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })));

    const { result } = renderHook(() => useMotionPreference());
    expect(result.current.mode).toBe("static");
    expect(result.current.signals.belowBreakpoint).toBe(true);
  });

  it("forces static when keyboard focus is inside boundary", () => {
    const boundary = document.createElement("div");
    const button = document.createElement("button");
    boundary.appendChild(button);
    document.body.appendChild(boundary);

    const ref = { current: boundary };

    const { result } = renderHook(() => useMotionPreference({ focusBoundaryRef: ref }));
    
    act(() => {
      button.focus();
      // Mock :focus-visible
      vi.spyOn(button, "matches").mockImplementation((selector) => selector === ":focus-visible");
      boundary.dispatchEvent(new Event("focusin", { bubbles: true }));
    });

    expect(result.current.mode).toBe("static");
    expect(result.current.signals.keyboardFocusInside).toBe(true);

    document.body.removeChild(boundary);
  });
});
