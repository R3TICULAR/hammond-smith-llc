import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MobileNav } from "./MobileNav";

// Mock next/navigation
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({
    children,
    href,
    onClick,
    className,
    "aria-current": ariaCurrent,
  }: {
    children: React.ReactNode;
    href: string;
    onClick?: () => void;
    className?: string;
    "aria-current"?: string;
  }) => (
    <a href={href} onClick={onClick} className={className} aria-current={ariaCurrent}>
      {children}
    </a>
  ),
}));

describe("MobileNav", () => {
  it("renders within an md:hidden wrapper", () => {
    const { container } = render(<MobileNav />);
    const wrapper = container.firstElementChild;
    expect(wrapper?.className).toContain("md:hidden");
  });

  it("renders a hamburger button with correct aria attributes", () => {
    render(<MobileNav />);
    const button = screen.getByLabelText("Open navigation menu");
    expect(button).toBeTruthy();
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(button.getAttribute("aria-controls")).toBe("mobile-nav-menu");
  });

  it("sets aria-expanded to true when sheet is open", async () => {
    render(<MobileNav />);
    const button = screen.getByLabelText("Open navigation menu");
    fireEvent.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });

  it("renders all navigation links when open", () => {
    render(<MobileNav />);
    const button = screen.getByLabelText("Open navigation menu");
    fireEvent.click(button);

    expect(screen.getByText("Home")).toBeTruthy();
    expect(screen.getByText("About")).toBeTruthy();
    expect(screen.getByText("Services")).toBeTruthy();
    expect(screen.getByText("Contact")).toBeTruthy();
    expect(screen.getByText("Client Portal")).toBeTruthy();
  });

  it("marks the active link with aria-current=page", () => {
    render(<MobileNav />);
    const button = screen.getByLabelText("Open navigation menu");
    fireEvent.click(button);

    const homeLink = screen.getByText("Home");
    expect(homeLink.getAttribute("aria-current")).toBe("page");

    const aboutLink = screen.getByText("About");
    expect(aboutLink.getAttribute("aria-current")).toBeNull();
  });

  it("closes the sheet when a link is clicked", () => {
    render(<MobileNav />);
    const button = screen.getByLabelText("Open navigation menu");
    fireEvent.click(button);

    const aboutLink = screen.getByText("About");
    fireEvent.click(aboutLink);

    expect(button.getAttribute("aria-expanded")).toBe("false");
  });
});
