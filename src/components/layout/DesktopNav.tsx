"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/lib/constants";

/**
 * Desktop navigation component styled with Stitch design tokens.
 * body-lg size links, primary color active state with bold + border-b-2.
 * Visible only at viewports ≥768px.
 *
 * Requirements: 2.1, 2.3, 2.5, 12.1
 */
export function DesktopNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
      {NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`px-3 py-2 text-body-lg transition-colors duration-200 ${
              isActive
                ? "text-primary font-bold border-b-2 border-primary"
                : "text-secondary hover:text-primary"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
