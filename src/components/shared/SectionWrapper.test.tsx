import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SectionWrapper } from "./SectionWrapper";

describe("SectionWrapper", () => {
  it("renders a semantic <section> element", () => {
    render(<SectionWrapper>Content</SectionWrapper>);
    const section = screen.getByText("Content").closest("section");
    expect(section).toBeTruthy();
  });

  it("applies consistent padding and max-width classes", () => {
    render(<SectionWrapper>Content</SectionWrapper>);
    const section = screen.getByText("Content").closest("section");
    expect(section?.className).toContain("py-16");
    expect(section?.className).toContain("md:py-24");
    expect(section?.className).toContain("max-w-4xl");
    expect(section?.className).toContain("mx-auto");
    expect(section?.className).toContain("px-4");
  });

  it("renders children correctly", () => {
    render(
      <SectionWrapper>
        <h2>Title</h2>
        <p>Paragraph</p>
      </SectionWrapper>
    );
    expect(screen.getByText("Title")).toBeTruthy();
    expect(screen.getByText("Paragraph")).toBeTruthy();
  });

  it("applies optional id attribute", () => {
    render(<SectionWrapper id="about-section">Content</SectionWrapper>);
    const section = screen.getByText("Content").closest("section");
    expect(section?.id).toBe("about-section");
  });

  it("appends additional className when provided", () => {
    render(<SectionWrapper className="bg-gray-100">Content</SectionWrapper>);
    const section = screen.getByText("Content").closest("section");
    expect(section?.className).toContain("bg-gray-100");
    // Still has base classes
    expect(section?.className).toContain("py-16");
  });

  it("does not add extra space when className is not provided", () => {
    render(<SectionWrapper>Content</SectionWrapper>);
    const section = screen.getByText("Content").closest("section");
    expect(section?.className).not.toMatch(/\s$/);
  });
});
