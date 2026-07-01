import Link from "next/link";
import siteConfig from "@/lib/siteConfig";
import { NAV_ITEMS, ROUTES } from "@/lib/constants";

/**
 * Site-wide footer with Stitch design: light bg (surface-dim),
 * 4-column grid, dark text on light background.
 *
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6
 */
export function Footer() {
  const { businessName, phone, email, address, officeHours } = siteConfig;
  const currentYear = new Date().getFullYear();

  const hasPhone = phone?.trim();
  const hasEmail = email?.trim();
  const hasAddress =
    address?.street?.trim() &&
    address?.city?.trim() &&
    address?.state?.trim() &&
    address?.zip?.trim();

  const telHref = hasPhone
    ? `tel:${phone.replace(/[^\d+]/g, "")}`
    : undefined;

  return (
    <footer className="bg-surface-dim border-t border-outline-variant">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <h2 className="text-headline-md text-on-surface mb-3">
              {businessName}
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Trusted tax preparation, accounting, and financial advisory for
              families and businesses since 1998.
            </p>
          </div>

          {/* Column 2: Core Services */}
          <div>
            <h3 className="text-label-lg text-on-surface mb-4 uppercase tracking-wider">
              Core Services
            </h3>
            <nav aria-label="Footer services navigation">
              <ul className="space-y-2">
                {NAV_ITEMS.filter((item) =>
                  ["/services", "/about", "/"].includes(item.href)
                ).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/services"
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Individual Tax
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Business Tax
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services"
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Bookkeeping
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 3: Legal */}
          <div>
            <h3 className="text-label-lg text-on-surface mb-4 uppercase tracking-wider">
              Legal
            </h3>
            <nav aria-label="Footer legal navigation">
              <ul className="space-y-2">
                <li>
                  <Link
                    href={ROUTES.privacyPolicy}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.privacyPolicy}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.clientPortal}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    Client Portal
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="text-label-lg text-on-surface mb-4 uppercase tracking-wider">
              Connect
            </h3>
            <ul className="space-y-2">
              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${email}`}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {email}
                  </a>
                </li>
              )}
              {hasPhone && (
                <li>
                  <a
                    href={telHref}
                    className="text-body-sm text-on-surface-variant hover:text-primary transition-colors"
                  >
                    {phone}
                  </a>
                </li>
              )}
              {/* {hasAddress && (
                <li>
                  <address className="not-italic text-body-sm text-on-surface-variant">
                    {address.street}<br />
                    {address.city}, {address.state} {address.zip}
                  </address>
                </li>
              )} */}
              {officeHours.length > 0 && (
                <li className="pt-2">
                  <p className="text-label-md text-on-surface mb-1">Office Hours</p>
                  <dl className="text-body-sm text-on-surface-variant space-y-0.5">
                    {officeHours.map((entry) => (
                      <div key={entry.days} className="flex gap-1">
                        <dt className="font-medium">{entry.days}:</dt>
                        <dd>{entry.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-outline-variant text-center">
          <p className="text-body-sm text-on-surface-variant">
            &copy; {currentYear} {businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
