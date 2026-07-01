import type { Metadata } from "next";
import { PortalAccess } from "@/components/pages/client-portal/PortalAccess";
import { generatePageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.clientPortal);

/**
 * Client Portal page — provides TaxDome portal redirect for existing clients.
 *
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5
 */
export default function ClientPortalPage() {
  return (
    <div className="relative flex items-center justify-center min-h-[calc(100vh-200px)] px-4 py-12">
      {/* Subtle dot pattern background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, var(--on-surface) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          opacity: 0.05,
        }}
        aria-hidden="true"
      />
      <PortalAccess />
    </div>
  );
}
