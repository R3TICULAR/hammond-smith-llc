/**
 * SEO metadata helper functions for Hammond & Smith LLC.
 * Generates Next.js Metadata objects with title, description, Open Graph, Twitter Cards, and canonical URL.
 *
 * Requirements: 11.1, 11.2, 11.3, 11.6, 11.8
 */

import type { Metadata } from "next";
import siteConfig from "@/lib/siteConfig";

export interface PageSEO {
  title: string; // 30-70 chars
  description: string; // 50-160 chars
  path: string; // e.g., '/about'
  ogImage?: string; // Open Graph image URL
}

/**
 * Default Open Graph image path (relative to siteUrl).
 * Pages can override this with a custom image.
 */
const DEFAULT_OG_IMAGE = "/og-image.png";

/**
 * Generates the page title following the pattern:
 * - Home: "Hammond & Smith LLC | Trusted Tax Preparation & Accounting Services"
 * - Other pages: "[Page Name] | Hammond & Smith LLC"
 */
export function generateTitle(pageName: string, isHome = false): string {
  if (isHome) {
    return `${siteConfig.businessName} | ${siteConfig.tagline}`;
  }
  return `${pageName} | ${siteConfig.businessName}`;
}

/**
 * Generates a full Next.js Metadata object for a page including:
 * - title and description
 * - Open Graph tags (og:title, og:description, og:image, og:url)
 * - Twitter Card metadata (summary type)
 * - Canonical URL via alternates.canonical
 */
export function generatePageMetadata(pageSEO: PageSEO): Metadata {
  const { title, description, path, ogImage } = pageSEO;
  const canonicalUrl = `${siteConfig.siteUrl}${path}`;
  const imageUrl = ogImage || `${siteConfig.siteUrl}${DEFAULT_OG_IMAGE}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.businessName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [imageUrl],
    },
  };
}

/**
 * Per-page SEO metadata definitions.
 * Each page has unique title (30-70 chars) and description (50-160 chars).
 */
export const PAGE_SEO: Record<string, PageSEO> = {
  home: {
    title: generateTitle("", true),
    description:
      "Family-owned tax preparation and accounting firm serving individuals and businesses with personalized financial services.",
    path: "/",
  },
  about: {
    title: generateTitle("About Us"),
    description:
      "Meet the experienced team behind Hammond & Smith LLC — CPAs, Enrolled Agents, and tax professionals dedicated to your financial success.",
    path: "/about",
  },
  services: {
    title: generateTitle("Services"),
    description:
      "Comprehensive tax preparation, bookkeeping, payroll, and accounting services for individuals and businesses from Hammond & Smith LLC.",
    path: "/services",
  },
  contact: {
    title: generateTitle("Contact Us"),
    description:
      "Get in touch with Hammond & Smith LLC for tax preparation, accounting, and bookkeeping services. Call, email, or send us a message.",
    path: "/contact",
  },
  clientPortal: {
    title: generateTitle("Client Portal"),
    description:
      "Access your secure TaxDome client portal to view documents, tax returns, and financial records at Hammond & Smith LLC.",
    path: "/client-portal",
  },
  privacyPolicy: {
    title: generateTitle("Privacy Policy"),
    description:
      "Privacy policy for Hammond & Smith LLC detailing how we collect, use, and protect your personal information.",
    path: "/privacy-policy",
  },
};

/**
 * Generates LocalBusiness JSON-LD structured data from siteConfig.
 * Used on the Home page for local SEO.
 *
 * Requirements: 11.7
 */
export function generateLocalBusinessSchema() {
  const { businessName, phone, email, address, officeHours } = siteConfig;

  const openingHoursSpecification = officeHours
    .filter((entry) => entry.hours.toLowerCase() !== "closed")
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.hours.split(" - ")[0] || entry.hours,
      closes: entry.hours.split(" - ")[1]?.split(" (")[0] || entry.hours,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessName,
    telephone: phone,
    email: email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.zip,
    },
    openingHours: officeHours.map(
      (entry) => `${entry.days} ${entry.hours}`
    ),
    openingHoursSpecification,
    url: siteConfig.siteUrl,
  };
}
