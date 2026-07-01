# Implementation Plan: Hammond & Smith LLC Marketing Website

## Overview

This plan implements a statically-generated marketing website for Hammond & Smith LLC using Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui. Tasks proceed from foundational configuration and types through shared components, page implementations, SEO, and finally integration/wiring. All code uses TypeScript with strict mode. Property-based tests use fast-check.

## Tasks

- [x] 1. Set up project foundation and configuration
  - [x] 1.1 Initialize Next.js project with TypeScript, Tailwind CSS, and shadcn/ui
    - Create Next.js App Router project with TypeScript strict mode enabled in `tsconfig.json`
    - Install and configure Tailwind CSS with a professional color palette (neutral base tones + accent)
    - Install and configure shadcn/ui (Button, Sheet, Input, Textarea, Label components)
    - Install fast-check as a dev dependency for property-based testing
    - Configure `next.config.ts` for Vercel compatibility (no custom server, no standalone output)
    - Set up `src/styles/globals.css` with Tailwind directives and CSS custom properties for the color palette
    - Configure `next/font` for font loading (2 typeface families max)
    - _Requirements: 15.1, 15.3, 16.2, 17.1, 13.6_

  - [x] 1.2 Create shared TypeScript types and constants
    - Create `src/types/index.ts` with all shared interfaces: `SiteConfig`, `SocialLink`, `OfficeHours`, `ContactFormData`, `ContactFormErrors`, `FormStatus`, `NavItem`, `PageSEO`, `Service`, `ServiceCardProps`, `SectionWrapperProps`, `CTAButtonProps`
    - Create `src/lib/constants.ts` with `NAV_ITEMS` array and route definitions
    - _Requirements: 10.2, 16.2, 16.5_

  - [x] 1.3 Create centralized site configuration with build-time validation
    - Create `src/lib/siteConfig.ts` with typed `SiteConfig` object containing all business data (name, phone, email, address, hours, TaxDome URL from `NEXT_PUBLIC_TAXDOME_URL` with fallback, social links, tagline, siteUrl)
    - Implement `validateConfig()` function that throws descriptive errors for missing required fields
    - Export validated config object for use across all components
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 17.3, 17.5_

  - [ ]* 1.4 Write property test for configuration validation
    - **Property 5: Configuration validation detects missing required fields**
    - **Validates: Requirements 10.5**
    - Generate `SiteConfig` objects with random fields set to empty/undefined/whitespace and verify `validateConfig` throws with the field name in the error message

  - [x] 1.5 Create form validation utilities
    - Create `src/lib/validation.ts` with `validateName`, `validateEmail`, `validatePhone`, `validateMessage`, and `validateContactForm` functions per design spec
    - _Requirements: 7.1, 7.2, 7.3_

  - [ ]* 1.6 Write property tests for form field validation
    - **Property 2: Contact form field validation correctness**
    - **Validates: Requirements 7.1, 7.2, 7.3**
    - Generate arbitrary strings (empty, whitespace-only, unicode, boundary lengths) and verify each validator returns error/null correctly

  - [ ]* 1.7 Write property test for composite form validation
    - **Property 3: Composite form validation aggregation**
    - **Validates: Requirements 7.6**
    - Generate `ContactFormData` with random valid/invalid field combinations and verify `validateContactForm` returns errors if and only if individual validators return non-null

  - [x] 1.8 Create URL validation utility
    - Create `isValidUrl` function in `src/lib/validation.ts` that returns true only for non-empty strings parseable by the `URL` constructor
    - _Requirements: 8.4, 8.5_

  - [ ]* 1.9 Write property test for URL validation
    - **Property 4: URL validation**
    - **Validates: Requirements 8.4, 8.5**
    - Generate arbitrary strings, valid URLs, null, undefined, empty strings and verify `isValidUrl` returns correct boolean

- [x] 2. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 3. Implement layout components
  - [x] 3.1 Create SectionWrapper shared component
    - Create `src/components/shared/SectionWrapper.tsx` applying consistent padding (`py-16 md:py-24`), max-width container (`max-w-4xl mx-auto px-4`), and semantic `<section>` element
    - _Requirements: 14.2, 14.5, 12.1, 15.2_

  - [x] 3.2 Create CTAButton shared component
    - Create `src/components/shared/CTAButton.tsx` using shadcn/ui Button with variant/size props, external link support (`target="_blank"`, `rel="noopener noreferrer"`)
    - _Requirements: 15.6, 16.3_

  - [x] 3.3 Create Header and DesktopNav components
    - Create `src/components/layout/Header.tsx` with sticky positioning (`sticky top-0 z-50`), logo/business name linking to Home
    - Create `src/components/layout/DesktopNav.tsx` with horizontal nav links, active link highlighting using pathname comparison, visible only at ≥768px
    - Use semantic `<header>` and `<nav>` elements
    - Active link style with 3:1 contrast ratio against non-active links
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 12.1, 12.3_

  - [x] 3.4 Create MobileNav client component
    - Create `src/components/layout/MobileNav.tsx` as a `"use client"` component using shadcn/ui Sheet
    - Implement hamburger button with `aria-expanded` and `aria-controls`
    - Implement focus trap within the sheet when open
    - Close on: link click, Escape key, outside click
    - Return focus to hamburger button on close
    - Visible only at <768px
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 12.2_

  - [x] 3.5 Create Footer component
    - Create `src/components/layout/Footer.tsx` as a Server Component
    - Display business info from `siteConfig`: phone (as `tel:` link), email (as `mailto:` link), address, office hours
    - Render navigation links to all 5 primary pages + Privacy Policy
    - Dynamic copyright year via `new Date().getFullYear()`
    - Conditionally omit missing fields rather than displaying empty content
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

  - [x] 3.6 Create RootLayout with Header, Footer, and font configuration
    - Create `src/app/layout.tsx` wrapping all pages with Header and Footer
    - Import and call `validateConfig()` to enforce build-time validation
    - Configure `next/font` imports and apply to body
    - Set up base metadata
    - Use semantic HTML structure (`<header>`, `<main>`, `<footer>`)
    - Include `prefers-reduced-motion` CSS to disable animations
    - _Requirements: 12.1, 13.4, 13.6, 15.4, 15.5, 16.4_

- [x] 4. Implement shared components and services data
  - [x] 4.1 Create ServiceCard shared component
    - Create `src/components/shared/ServiceCard.tsx` displaying title, description (max 200 chars), benefits list (3-6 items), and CTA linking to Contact page
    - _Requirements: 6.2, 16.3_

  - [x] 4.2 Create services data and Testimonial/ContactInfo shared components
    - Define `SERVICES` array in `src/lib/constants.ts` with all 7 services (Individual Tax Prep, Business Tax Prep, Tax Planning, Bookkeeping, Payroll, Accounting, IRS Assistance) each with description ≤200 chars and 3-6 benefits
    - Create `src/components/shared/Testimonial.tsx` for testimonial cards
    - Create `src/components/shared/ContactInfo.tsx` for business contact details block
    - _Requirements: 6.1, 6.4, 4.5, 7.7_

  - [ ]* 4.3 Write property test for service data invariants
    - **Property 1: Service data invariants**
    - **Validates: Requirements 6.2**
    - Verify all services in the `SERVICES` constant have description ≤200 chars and 3-6 benefits; also generate arbitrary Service objects to test the invariant check function

- [x] 5. Implement page components
  - [x] 5.1 Implement Home page with all sections
    - Create `src/components/pages/home/HeroSection.tsx` with headline, subheadline, CTA button
    - Create `src/components/pages/home/IntroSection.tsx` (≤150 words)
    - Create `src/components/pages/home/ServicesOverview.tsx` (≥3 services linking to Services page)
    - Create `src/components/pages/home/WhyChooseUs.tsx` (≥3 differentiators)
    - Create `src/components/pages/home/TestimonialsSection.tsx` (≥2 placeholder testimonials)
    - Create `src/components/pages/home/ContactPreview.tsx` (phone from config + Contact link)
    - Create `src/app/page.tsx` composing all sections in correct order: Hero, Intro, Services Overview, Why Choose Us, Testimonials, Contact Preview
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8_

  - [x] 5.2 Implement About page
    - Create `src/components/pages/about/CompanyStory.tsx` with heading + history paragraph
    - Create `src/components/pages/about/Credentials.tsx` with experience and qualifications
    - Create `src/components/pages/about/MissionValues.tsx` with mission statement + ≥3 values
    - Create `src/components/pages/about/TeamSection.tsx` with ≥2 team member placeholders (name, role, image placeholder)
    - Create `src/app/about/page.tsx` composing all sections with visible headings
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

  - [x] 5.3 Implement Services page
    - Create `src/components/pages/services/ServicesList.tsx` rendering all 7 ServiceCards in defined order
    - Create `src/app/services/page.tsx` displaying all services without pagination
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [x] 5.4 Implement Contact page with form and business info
    - Create `src/components/pages/contact/ContactForm.tsx` as a `"use client"` component with: name (max 100), email (max 254), phone (optional, max 20), message (max 2000) fields
    - Implement client-side validation using `validateContactForm`
    - Display inline errors adjacent to invalid fields using `aria-describedby`
    - Implement form states: idle, submitting, success, error
    - Preserve entered data on submission failure
    - Create `src/app/contact/actions.ts` server action for form submission
    - Create `src/components/pages/contact/MapPlaceholder.tsx` for map placeholder
    - Create `src/app/contact/page.tsx` composing ContactForm, business info (phone, email, address, hours from config), and map
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 12.5_

  - [x] 5.5 Implement Client Portal page
    - Create `src/components/pages/client-portal/PortalAccess.tsx` as Server Component
    - Read `taxDomeUrl` from config, validate with `isValidUrl`
    - If valid: render prominent button opening URL in new tab with `rel="noopener noreferrer"` and external icon/label
    - If invalid/empty: hide button and show "portal unavailable" message
    - Create `src/app/client-portal/page.tsx` with explanatory text + PortalAccess component
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [x] 5.6 Implement Privacy Policy placeholder and custom 404 page
    - Create `src/app/privacy-policy/page.tsx` with placeholder content
    - Create `src/app/not-found.tsx` with heading indicating page not found + link to Home
    - _Requirements: 1.3, 9.5_

- [x] 6. Checkpoint - Ensure all pages render correctly
  - Ensure all tests pass, ask the user if questions arise.

- [x] 7. Implement SEO, sitemap, and robots.txt
  - [x] 7.1 Create SEO metadata helper and per-page metadata
    - Create `src/lib/seo.ts` with helper functions to generate metadata objects per page
    - Implement unique titles (30-70 chars) and descriptions (50-160 chars) for each page
    - Title pattern: "[Page Name] | Hammond & Smith LLC" (Home uses "Hammond & Smith LLC | [tagline]")
    - Include Open Graph tags (og:title, og:description, og:image, og:url)
    - Include Twitter Card metadata (summary type)
    - Include canonical URL tags
    - Add `generateMetadata` exports to each page file
    - _Requirements: 11.1, 11.2, 11.3, 11.6, 11.8_

  - [ ]* 7.2 Write property test for SEO metadata length constraints
    - **Property 6: SEO metadata length constraints**
    - **Validates: Requirements 11.1**
    - Generate page names/descriptions of varying lengths and verify generated metadata stays within 30-70 chars (title) and 50-160 chars (description)

  - [x] 7.3 Implement LocalBusiness JSON-LD structured data
    - Create `generateLocalBusinessSchema` function in `src/lib/seo.ts`
    - Output JSON-LD with name, telephone, email, address (streetAddress, addressLocality, addressRegion, postalCode), and openingHours from config
    - Render as `<script type="application/ld+json">` on the Home page
    - _Requirements: 11.7_

  - [ ]* 7.4 Write property test for JSON-LD schema completeness
    - **Property 7: JSON-LD LocalBusiness schema completeness**
    - **Validates: Requirements 11.7**
    - Generate valid SiteConfig objects and verify the JSON-LD output contains all required properties sourced from config

  - [x] 7.5 Create robots.txt and sitemap.xml generation
    - Create `src/app/robots.ts` generating robots.txt with User-agent directive and sitemap reference
    - Create `src/app/sitemap.ts` generating sitemap.xml conforming to sitemaps.org schema, referencing all public pages
    - _Requirements: 11.4, 11.5_

- [x] 8. Final integration, accessibility, and build verification
  - [x] 8.1 Wire responsive design and accessibility compliance
    - Verify all pages use Tailwind responsive utilities for layout adaptation
    - Ensure single-column layout at <768px, constrained max-width at >1280px
    - Verify heading hierarchy (h1-h6) without skipped levels on all pages
    - Ensure all focusable elements have 2px solid outline focus indicators with 3:1 contrast
    - Ensure minimum 4.5:1 color contrast for normal text, 3:1 for large text
    - Add `prefers-reduced-motion` media query to disable all animations
    - Verify all images use `next/image` with proper alt text (descriptive for informational, empty for decorative)
    - _Requirements: 12.1, 12.2, 12.3, 12.4, 12.6, 12.7, 12.8, 12.9, 13.3, 14.1, 14.2, 14.3, 14.4, 14.5_

  - [x] 8.2 Create README.md with project documentation
    - Include project overview, local development setup (install + dev commands), environment variables table (name, description, required/optional), and Vercel deployment steps
    - _Requirements: 17.4_

  - [ ]* 8.3 Write unit tests for component rendering and navigation behavior
    - Test each page renders without errors
    - Test navigation active link highlighting per route
    - Test mobile nav open/close, focus trap, Escape key
    - Test footer conditional field omission and dynamic copyright year
    - Test client portal button rendering vs unavailable message
    - Test 404 page renders heading and home link
    - _Requirements: 1.3, 2.3, 2.5, 3.2, 3.4, 3.5, 8.4, 8.5, 9.4, 9.6_

  - [x] 8.4 Verify build succeeds and static generation works
    - Run `next build` and confirm exit code 0 with no TypeScript errors
    - Verify all pages generate static HTML
    - Verify `robots.txt` and `sitemap.xml` are generated
    - _Requirements: 13.2, 17.2_

- [x] 9. Final checkpoint - Ensure all tests pass and build succeeds
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties using fast-check with minimum 100 iterations
- Unit tests validate specific examples and edge cases
- The contact form server action (`actions.ts`) can initially log/no-op and be connected to a real backend later
- All components are React Server Components unless explicitly marked as client components (ContactForm, MobileNav)

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2", "1.3"] },
    { "id": 2, "tasks": ["1.4", "1.5", "1.8"] },
    { "id": 3, "tasks": ["1.6", "1.7", "1.9"] },
    { "id": 4, "tasks": ["3.1", "3.2", "4.1", "4.2"] },
    { "id": 5, "tasks": ["3.3", "3.4", "3.5", "4.3"] },
    { "id": 6, "tasks": ["3.6"] },
    { "id": 7, "tasks": ["5.1", "5.2", "5.3", "5.5", "5.6"] },
    { "id": 8, "tasks": ["5.4"] },
    { "id": 9, "tasks": ["7.1", "7.3", "7.5"] },
    { "id": 10, "tasks": ["7.2", "7.4"] },
    { "id": 11, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 12, "tasks": ["8.4"] }
  ]
}
```
