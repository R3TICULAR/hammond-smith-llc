import Link from "next/link";
import siteConfig from "@/lib/siteConfig";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

/**
 * Sticky header component with Stitch design styling.
 * White background with subtle border-bottom, logo in headline-md.
 *
 * Requirements: 2.2, 2.4, 12.1
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-outline-variant bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto flex h-16 items-center justify-between px-6 md:px-16">
        <Link
          href="/"
          className="text-headline-md text-primary hover:opacity-80 transition-opacity"
        >
          {siteConfig.businessName}
        </Link>

        <div className="flex items-center gap-6">
          <DesktopNav />

          <Link
            href="/contact"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-primary text-primary-foreground text-label-lg rounded-lg hover:bg-primary-container transition-colors"
          >
            Contact Us
          </Link>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
