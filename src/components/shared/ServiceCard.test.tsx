import { describe, it, expect, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { ServiceCard } from "./ServiceCard";

// Mock next/link to render a plain anchor
vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

const defaultProps = {
  title: "Individual Tax Preparation",
  description: "Expert tax preparation for individuals and families.",
  benefits: [
    "Maximize your refund",
    "E-file available",
    "Year-round support",
  ],
  ctaHref: "/contact",
};

describe("ServiceCard", () => {
  it("renders the title as a heading", () => {
    render(<ServiceCard {...defaultProps} />);
    const heading = screen.getByRole("heading", { level: 3 });
    expect(heading).toHaveTextContent("Individual Tax Preparation");
  });

  it("renders the description text", () => {
    render(<ServiceCard {...defaultProps} />);
    expect(
      screen.getByText(
        "Expert tax preparation for individuals and families."
      )
    ).toBeInTheDocument();
  });

  it("renders all benefits as list items", () => {
    render(<ServiceCard {...defaultProps} />);
    const list = screen.getByRole("list");
    expect(list).toBeInTheDocument();

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveTextContent("Maximize your refund");
    expect(items[1]).toHaveTextContent("E-file available");
    expect(items[2]).toHaveTextContent("Year-round support");
  });

  it("renders a CTA link pointing to ctaHref", () => {
    render(<ServiceCard {...defaultProps} />);
    const link = screen.getByRole("link", { name: "Get Started" });
    expect(link).toHaveAttribute("href", "/contact");
  });

  it("uses custom ctaLabel when provided", () => {
    render(<ServiceCard {...defaultProps} ctaLabel="Schedule Consultation" />);
    const link = screen.getByRole("link", { name: "Schedule Consultation" });
    expect(link).toBeInTheDocument();
  });

  it("renders benefits list with an accessible label", () => {
    render(<ServiceCard {...defaultProps} />);
    const list = screen.getByRole("list", {
      name: "Benefits of Individual Tax Preparation",
    });
    expect(list).toBeInTheDocument();
  });

  it("renders 6 benefits when provided", () => {
    const sixBenefits = [
      "Benefit 1",
      "Benefit 2",
      "Benefit 3",
      "Benefit 4",
      "Benefit 5",
      "Benefit 6",
    ];
    render(<ServiceCard {...defaultProps} benefits={sixBenefits} />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(6);
  });
});
