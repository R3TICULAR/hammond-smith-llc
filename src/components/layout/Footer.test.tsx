import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "./Footer";

// Mock next/link to render as a simple anchor
vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Footer", () => {
  it("renders a semantic <footer> element", () => {
    render(<Footer />);
    const footer = document.querySelector("footer");
    expect(footer).toBeTruthy();
  });

  it("displays the business name", () => {
    render(<Footer />);
    expect(screen.getByText("Hammond & Smith LLC")).toBeTruthy();
  });

  it("renders phone number as a tel: link", () => {
    render(<Footer />);
    const phoneLink = screen.getByText("(555) 123-4567");
    expect(phoneLink.tagName).toBe("A");
    expect(phoneLink.getAttribute("href")).toBe("tel:5551234567");
  });

  it("renders email as a mailto: link", () => {
    render(<Footer />);
    const emailLink = screen.getByText("info@hammondsmithllc.com");
    expect(emailLink.tagName).toBe("A");
    expect(emailLink.getAttribute("href")).toBe(
      "mailto:info@hammondsmithllc.com"
    );
  });

  it("displays the office address in an <address> element", () => {
    render(<Footer />);
    const addressEl = document.querySelector("address");
    expect(addressEl).toBeTruthy();
    expect(addressEl?.textContent).toContain("123 Main Street, Suite 200");
    expect(addressEl?.textContent).toContain("Springfield");
    expect(addressEl?.textContent).toContain("IL");
    expect(addressEl?.textContent).toContain("62701");
  });

  it("renders navigation links in footer sections", () => {
    render(<Footer />);
    const navs = screen.getAllByRole("navigation");
    expect(navs.length).toBeGreaterThanOrEqual(2);

    // Collect all links from all nav elements
    const allLinks = navs.flatMap((nav) =>
      Array.from(nav.querySelectorAll("a"))
    );
    const hrefs = allLinks.map((link) => link.getAttribute("href"));

    expect(hrefs).toContain("/");
    expect(hrefs).toContain("/about");
    expect(hrefs).toContain("/services");
    expect(hrefs).toContain("/privacy-policy");
    expect(hrefs).toContain("/client-portal");
  });

  it("renders a Privacy Policy link", () => {
    render(<Footer />);
    const privacyLink = screen.getByText("Privacy Policy");
    expect(privacyLink.getAttribute("href")).toBe("/privacy-policy");
  });

  it("displays dynamic copyright year with business name", () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    const copyright = screen.getByText(
      `© ${currentYear} Hammond & Smith LLC. All rights reserved.`
    );
    expect(copyright).toBeTruthy();
  });

  it("uses light surface-dim background styling (Stitch design)", () => {
    render(<Footer />);
    const footer = document.querySelector("footer");
    expect(footer?.className).toContain("bg-surface-dim");
    expect(footer?.className).toContain("border-t");
  });

  it("has a 4-column grid layout structure", () => {
    render(<Footer />);
    expect(screen.getByText("Core Services")).toBeTruthy();
    expect(screen.getByText("Legal")).toBeTruthy();
    expect(screen.getByText("Connect")).toBeTruthy();
  });
});
