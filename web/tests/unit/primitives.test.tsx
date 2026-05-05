import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Section } from "@/components/primitives/Section";
import { PhoneFrame } from "@/components/primitives/PhoneFrame";
import { BrowserFrame } from "@/components/primitives/BrowserFrame";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { GradientText } from "@/components/primitives/GradientText";
import { MutedText } from "@/components/primitives/MutedText";
import { RevealOnView } from "@/components/primitives/RevealOnView";
import React from "react";

// Mock framer-motion as it depends on browser APIs not fully available in jsdom
vi.mock("framer-motion", () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

describe("Section Primitive", () => {
  it("renders with correct id", () => {
    render(<Section id="test-section" heading="Test">Content</Section>);
    expect(screen.getByRole("region")).toHaveAttribute("id", "test-section");
  });

  it("renders h1 when headingLevel is 1", () => {
    render(<Section id="s" heading="Title" headingLevel={1}>Content</Section>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Title");
  });

  it("renders h2 by default", () => {
    render(<Section id="s" heading="Title">Content</Section>);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Title");
  });

  it("applies navy tone classes", () => {
    const { container } = render(<Section id="s" tone="navy">Content</Section>);
    const section = container.firstChild;
    expect(section).toHaveClass("bg-brand-navy");
    expect(section).toHaveClass("text-white");
  });

  it("omits eyebrow when not provided", () => {
    render(<Section id="s">Content</Section>);
    expect(screen.queryByText(/./, { selector: "span.text-brand-accent" })).not.toBeInTheDocument();
  });
});

describe("PhoneFrame Primitive", () => {
  it("renders image with alt text", () => {
    render(<PhoneFrame src="/test.png" alt="App screenshot" width={100} height={200} />);
    const img = screen.getByAltText("App screenshot");
    expect(img).toBeInTheDocument();
  });

  it("adds loading lazy when not priority", () => {
    render(<PhoneFrame src="/test.png" alt="a" width={100} height={200} />);
    const img = screen.getByAltText("a");
    expect(img).toHaveAttribute("loading", "lazy");
  });
});

describe("BrowserFrame Primitive", () => {
  it("renders decorative dots with aria-hidden", () => {
    const { container } = render(<BrowserFrame src="/t.png" alt="a" width={100} height={100} />);
    const dots = container.querySelectorAll("[aria-hidden='true']");
    expect(dots.length).toBeGreaterThanOrEqual(3);
  });
});

describe("Eyebrow Primitive", () => {
  it("renders span with tracking classes", () => {
    render(<Eyebrow>New Feature</Eyebrow>);
    const eyebrow = screen.getByText("New Feature");
    expect(eyebrow.tagName).toBe("SPAN");
    expect(eyebrow).toHaveClass("tracking-widest");
  });
});

describe("GradientText Primitive", () => {
  it("applies gradient classes", () => {
    render(<GradientText>Highlighted</GradientText>);
    const text = screen.getByText("Highlighted");
    expect(text).toHaveClass("bg-clip-text");
  });
});

describe("RevealOnView Primitive", () => {
  it("renders children statically initially", () => {
    render(<RevealOnView>Reveal Me</RevealOnView>);
    expect(screen.getByText("Reveal Me")).toBeInTheDocument();
  });
});
