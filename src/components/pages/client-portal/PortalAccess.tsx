import Link from "next/link";
import siteConfig from "@/lib/siteConfig";
import { isValidUrl } from "@/lib/validation";

/**
 * PortalAccess component for the Client Portal page.
 * Renders a 2-column card with branding panel and TaxDome redirect.
 *
 * Requirements: 8.1, 8.2, 8.3, 8.4, 8.5
 */
export function PortalAccess() {
  const portalAvailable = isValidUrl(siteConfig.taxDomeUrl);

  return (
    <div className="grid md:grid-cols-2 max-w-[1200px] w-full rounded-lg border border-outline-variant shadow-sm overflow-hidden bg-surface-container-lowest">
      {/* Left column - Branding panel (hidden on mobile) */}
      <div className="hidden md:flex flex-col justify-center relative bg-primary p-10 lg:p-12 overflow-hidden">
        {/* Decorative blurred circles */}
        <div
          className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-primary-container opacity-30 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-surface-tint opacity-20 blur-2xl"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <h2 className="text-headline-md text-primary-fixed mb-3">
            Hammond &amp; Smith
          </h2>
          <p className="text-body-md text-primary-fixed/80 mb-8">
            A tradition of financial excellence built on trust, precision, and personalized service.
          </p>

          <div className="space-y-6">
            {/* Feature callout: Bank-Grade Security */}
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary-fixed"
                  aria-hidden="true"
                >
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <div>
                <p className="text-label-lg text-primary-fixed">
                  Bank-Grade Security
                </p>
                <p className="text-body-sm text-primary-fixed/70">
                  256-bit encryption and multi-factor authentication protect your data.
                </p>
              </div>
            </div>

            {/* Feature callout: Precise Authority */}
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary-fixed"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
              </div>
              <div>
                <p className="text-label-lg text-primary-fixed">
                  Precise Authority
                </p>
                <p className="text-body-sm text-primary-fixed/70">
                  Access historical returns, tax strategy documents, and financial reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right column - Portal access area */}
      <div className="flex flex-col justify-center p-8 md:p-10 lg:p-12">
        <h1 className="text-headline-lg text-primary mb-2">Welcome Back</h1>
        <p className="text-body-md text-on-surface-variant mb-8">
          Please enter your credentials to access your portal.
        </p>

        <div className="space-y-6">
          <p className="text-body-md text-on-surface">
            Existing clients can securely access their documents, tax returns, and financial records through our TaxDome client portal.
          </p>

          {portalAvailable ? (
            <a
              href={siteConfig.taxDomeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full rounded-md bg-primary px-6 py-3 text-label-lg text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Access Client Portal
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              <span className="sr-only">(opens in new tab)</span>
            </a>
          ) : (
            <div
              className="rounded-md border border-outline-variant bg-surface-container-low px-4 py-3 text-body-md text-on-surface-variant"
              role="status"
            >
              Portal link currently unavailable. Please contact our office for assistance.
            </div>
          )}
        </div>

        <div className="mt-8 pt-6 border-t border-outline-variant">
          <p className="text-body-sm text-on-surface-variant">
            New client at Hammond &amp; Smith?{" "}
            <Link
              href="/contact"
              className="text-primary font-medium hover:underline"
            >
              Request Portal Access
            </Link>
          </p>
        </div>

        {/* Security footer */}
        <div className="mt-6 flex items-center gap-2 text-on-surface-variant">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span className="text-label-md">
            Protected by 256-bit SSL Encryption
          </span>
        </div>
      </div>
    </div>
  );
}
