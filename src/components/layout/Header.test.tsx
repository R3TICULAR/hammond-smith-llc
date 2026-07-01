import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Header } from "./Header";
import { DesktopNav } from "./DesktopNav";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
}));

// Mock next/link to render a simple anchor
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    ...props
  }: {
    children: React.ReactNode;
    href: string;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("Header", () => {
  it("renders a semantic <header> element", () => {
    render(<Header />);
    const header = screen.getByRole("banner");
    expect(header).toBeTruthy();
  });

  it("has sticky positioning classes", () => {
    render(<Header />);
    const header = screen.getByRole("banner");
    expect(header.className).toContain("sticky");
    expect(header.className).toContain("top-0");
    expect(header.className).toContain("z-50");
  });

  it("renders business name linking to Home", () => {
    render(<Header />);
    const link = screen.getByText("Hammond & Smith LLC");
    expect(link).toBeTruthy();
    expect(link.closest("a")?.getAttribute("href")).toBe("/");
  });

  it("has a subtle border-bottom for separation", () => {
    render(<Header />);
    const header = screen.getByRole("banner");
    expect(header.className).toContain("border-b");
  });

  it("renders a Contact Us CTA button", () => {
    render(<Header />);
    const ctaLink = screen.getByText("Contact Us");
    expect(ctaLink).toBeTruthy();
    expect(ctaLink.closest("a")?.getAttribute("href")).toBe("/contact");
  });
});

describe("DesktopNav", () => {
  it("renders a semantic <nav> element with aria-label", () => {
    render(<DesktopNav />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav).toBeTruthy();
  });

  it("renders all navigation links", () => {
    render(<DesktopNav />);
    expect(screen.getByText("Home")).toBeTruthy();
    expect(screen.getByText("About")).toBeTruthy();
    expect(screen.getByText("Services")).toBeTruthy();
    expect(screen.getByText("Contact")).toBeTruthy();
    expect(screen.getByText("Client Portal")).toBeTruthy();
  });

  it("is hidden below 768px and visible at md breakpoint", () => {
    render(<DesktopNav />);
    const nav = screen.getByRole("navigation", { name: "Main navigation" });
    expect(nav.className).toContain("hidden");
    expect(nav.className).toContain("md:flex");
  });

  it("highlights the active link with aria-current='page'", async () => {
    const { usePathname } = await import("next/navigation");
    (usePathname as ReturnType<typeof vi.fn>).mockReturnValue("/about");

    render(<DesktopNav />);
    const aboutLink = screen.getByText("About").closest("a");
    expect(aboutLink?.getAttribute("aria-current")).toBe("page");

    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink?.getAttribute("aria-current")).toBeNull();
  });

  it("does not highlight any link when pathname does not match nav items", async () => {
    const { usePathname } = await import("next/navigation");
    (usePathname as ReturnType<typeof vi.fn>).mockReturnValue("/privacy-policy");

    render(<DesktopNav />);
    const links = screen.getAllByRole("link");
    links.forEach((link) => {
      expect(link.getAttribute("aria-current")).toBeNull();
    });
  });

  it("active link has distinct styling from non-active links", async () => {
    const { usePathname } = await import("next/navigation");
    (usePathname as ReturnType<typeof vi.fn>).mockReturnValue("/services");

    render(<DesktopNav />);
    const activeLink = screen.getByText("Services").closest("a");
    const inactiveLink = screen.getByText("About").closest("a");

    // Active link uses primary color and bold weight
    expect(activeLink?.className).toContain("text-primary");
    expect(activeLink?.className).toContain("font-bold");
    expect(activeLink?.className).toContain("border-primary");

    // Inactive link uses secondary color
    expect(inactiveLink?.className).toContain("text-secondary");
  });
});
