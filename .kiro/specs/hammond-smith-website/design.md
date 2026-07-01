# Design Document: Hammond & Smith LLC Marketing Website

## Overview

This design describes a statically-generated marketing website for Hammond & Smith LLC, a family-owned tax preparation and accounting firm. The site is built with Next.js App Router, TypeScript, Tailwind CSS, and shadcn/ui, deployed on Vercel.

The architecture prioritizes:
- **Static rendering (SSG)** for all pages — no server-side or client-side data fetching at runtime
- **React Server Components** by default, with client components only where browser APIs or interactivity are required
- **Centralized configuration** — a single typed object drives all business data across the site
- **Accessibility first** — semantic HTML, ARIA where needed, keyboard navigation, WCAG 2.2 AA compliance
- **Local SEO** — structured data, Open Graph, Twitter Cards, sitemap, robots.txt

The site serves five primary pages (Home, About, Services, Contact, Client Portal), a custom 404 page, and a Privacy Policy placeholder. All pages share a common layout with sticky header navigation and footer.

## Architecture

### High-Level Component Hierarchy

```
RootLayout
├── Header (sticky, contains Navigation)
│   ├── DesktopNav (≥768px)
│   └── MobileNav (<768px, slide-out sheet)
├── <page content> (rendered per-route)
│   ├── HomePage
│   ├── AboutPage
│   ├── ServicesPage
│   ├── ContactPage
│   ├── ClientPortalPage
│   ├── PrivacyPolicyPage
│   └── NotFoundPage (404)
└── Footer
```

### Data Flow

```mermaid
graph TD
    A[siteConfig.ts] -->|typed config object| B[RootLayout]
    B --> C[Header/Navigation]
    B --> D[Footer]
    B --> E[Page Components]
    E --> F[Service Cards]
    E --> G[Contact Form]
    E --> H[Client Portal Button]
    
    I[SEO metadata per page] -->|generateMetadata| E
    J[ENV: NEXT_PUBLIC_TAXDOME_URL] -->|fallback in config| A
```

All business data flows from `siteConfig.ts` → layout/page components. There is no runtime API, no database, and no authentication. The contact form submits to a Vercel serverless function (API route) or external service.

### Rendering Strategy

| Page | Rendering | Rationale |
|------|-----------|-----------|
| All pages | Static (SSG) | No user-specific or request-time data |
| Contact form | Client Component | Requires useState, event handlers |
| Mobile nav | Client Component | Requires useState for open/close, focus management |
| Everything else | Server Component | No browser APIs needed |

## Components and Interfaces

### Directory Structure

```
src/
├── app/
│   ├── layout.tsx              # RootLayout: fonts, metadata, Header + Footer
│   ├── page.tsx                # Home page
│   ├── about/
│   │   └── page.tsx
│   ├── services/
│   │   └── page.tsx
│   ├── contact/
│   │   ├── page.tsx
│   │   └── actions.ts          # Server action for form submission
│   ├── client-portal/
│   │   └── page.tsx
│   ├── privacy-policy/
│   │   └── page.tsx
│   ├── not-found.tsx           # Custom 404
│   ├── robots.ts               # Generated robots.txt
│   ├── sitemap.ts              # Generated sitemap.xml
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── Header.tsx          # Sticky header wrapper
│   │   ├── DesktopNav.tsx      # Desktop navigation links
│   │   ├── MobileNav.tsx       # Mobile slide-out menu (client component)
│   │   └── Footer.tsx          # Site-wide footer
│   ├── shared/
│   │   ├── ServiceCard.tsx     # Reusable service card
│   │   ├── SectionWrapper.tsx  # Consistent section padding/max-width
│   │   ├── CTAButton.tsx       # Reusable call-to-action button
│   │   ├── Testimonial.tsx     # Testimonial card
│   │   └── ContactInfo.tsx     # Business contact details block
│   └── pages/
│       ├── home/
│       │   ├── HeroSection.tsx
│       │   ├── IntroSection.tsx
│       │   ├── ServicesOverview.tsx
│       │   ├── WhyChooseUs.tsx
│       │   ├── TestimonialsSection.tsx
│       │   └── ContactPreview.tsx
│       ├── about/
│       │   ├── CompanyStory.tsx
│       │   ├── Credentials.tsx
│       │   ├── MissionValues.tsx
│       │   └── TeamSection.tsx
│       ├── services/
│       │   └── ServicesList.tsx
│       ├── contact/
│       │   ├── ContactForm.tsx     # Client component
│       │   └── MapPlaceholder.tsx
│       └── client-portal/
│           └── PortalAccess.tsx
├── lib/
│   ├── siteConfig.ts           # Configuration object + types
│   ├── validation.ts           # Form validation utilities
│   ├── seo.ts                  # SEO metadata helper functions
│   └── constants.ts            # Route definitions, nav items
├── types/
│   └── index.ts                # Shared TypeScript types
└── styles/
    └── globals.css             # Tailwind directives + custom properties
```

### Layout Components

**Header** (Server Component)
- Renders sticky `<header>` with `position: sticky; top: 0; z-index: 50`
- Contains business logo/name linking to `/`
- Renders `DesktopNav` for ≥768px and `MobileNav` for <768px via Tailwind responsive classes

**DesktopNav** (Server Component)
- Renders `<nav>` with horizontal link list
- Active link determination via `usePathname()` — this requires client boundary only for the active-link indicator; alternatively, pass `pathname` from a thin client wrapper
- Links: Home, About, Services, Contact, Client Portal

**MobileNav** (Client Component — `"use client"`)
- Uses shadcn/ui `Sheet` component for slide-out behavior
- Hamburger button with `aria-expanded`, `aria-controls`
- Focus trap within the sheet when open
- Close on: link click, Escape key, outside click
- Returns focus to hamburger button on close

**Footer** (Server Component)
- Renders business info from `siteConfig`
- Phone as `<a href="tel:...">`, email as `<a href="mailto:...">`
- Navigation links to all 5 pages + Privacy Policy
- Dynamic copyright year: `new Date().getFullYear()`
- Conditionally omits fields if missing from config

### Shared Components

**ServiceCard**
```tsx
interface ServiceCardProps {
  title: string;
  description: string;        // max 200 chars
  benefits: string[];          // 3-6 items
  ctaHref: string;
  ctaLabel?: string;
}
```

**SectionWrapper**
```tsx
interface SectionWrapperProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
}
```
Applies consistent padding (`py-16 md:py-24`), max-width container (`max-w-4xl mx-auto px-4`), and semantic `<section>` element.

**CTAButton**
```tsx
interface CTAButtonProps {
  href: string;
  variant?: "default" | "outline" | "ghost";
  size?: "default" | "lg";
  external?: boolean;          // adds target="_blank" rel="noopener noreferrer"
  children: React.ReactNode;
}
```

### Page-Specific Components

**ContactForm** (Client Component)
- Fields: name, email, phone (optional), message
- Client-side validation before submission
- Submits via Next.js Server Action (`app/contact/actions.ts`)
- States: idle, submitting, success, error
- Preserves input on error
- Accessible error messages via `aria-describedby`

**PortalAccess** (Server Component)
- Reads `taxDomeUrl` from config
- Validates URL format
- Renders button or "unavailable" message based on URL validity

## Data Models

### Configuration Object

```typescript
interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

interface OfficeHours {
  days: string;
  hours: string;
}

interface SiteConfig {
  businessName: string;
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  officeHours: OfficeHours[];
  taxDomeUrl: string;
  socialLinks: SocialLink[];       // 0-10 entries
  tagline: string;
  siteUrl: string;                  // canonical base URL
}
```

**Validation at build time**: A `validateConfig()` function runs during the build (imported in `layout.tsx`). If any required field is empty/undefined, it throws an error that halts the build with a descriptive message.

```typescript
function validateConfig(config: SiteConfig): void {
  const requiredStringFields: (keyof SiteConfig)[] = [
    'businessName', 'phone', 'email', 'tagline', 'siteUrl'
  ];
  for (const field of requiredStringFields) {
    if (!config[field] || (typeof config[field] === 'string' && config[field].trim() === '')) {
      throw new Error(`[SiteConfig] Required field "${field}" is missing or empty.`);
    }
  }
  // Address validation
  const { address } = config;
  for (const key of ['street', 'city', 'state', 'zip'] as const) {
    if (!address[key]?.trim()) {
      throw new Error(`[SiteConfig] Required address field "${key}" is missing or empty.`);
    }
  }
  // officeHours must have at least one entry
  if (!config.officeHours.length) {
    throw new Error('[SiteConfig] At least one officeHours entry is required.');
  }
}
```

### Contact Form Data

```typescript
interface ContactFormData {
  name: string;           // 1-100 chars, at least 1 non-whitespace
  email: string;          // 1-254 chars, matches local-part@domain pattern
  phone: string;          // 0-20 chars, optional
  message: string;        // 1-2000 chars, at least 1 non-whitespace
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';
```

### Form Validation Functions

```typescript
function validateName(value: string): string | null {
  if (!value.trim()) return 'Name is required';
  if (value.length > 100) return 'Name must be 100 characters or less';
  return null;
}

function validateEmail(value: string): string | null {
  if (!value.trim()) return 'Email is required';
  if (value.length > 254) return 'Email must be 254 characters or less';
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) return 'Please enter a valid email address';
  return null;
}

function validatePhone(value: string): string | null {
  if (value.length > 20) return 'Phone must be 20 characters or less';
  return null;
}

function validateMessage(value: string): string | null {
  if (!value.trim()) return 'Message is required';
  if (value.length > 2000) return 'Message must be 2000 characters or less';
  return null;
}

function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const nameError = validateName(data.name);
  const emailError = validateEmail(data.email);
  const phoneError = validatePhone(data.phone);
  const messageError = validateMessage(data.message);
  if (nameError) errors.name = nameError;
  if (emailError) errors.email = emailError;
  if (phoneError) errors.phone = phoneError;
  if (messageError) errors.message = messageError;
  return errors;
}
```

### URL Validation (Client Portal)

```typescript
function isValidUrl(value: string | null | undefined): boolean {
  if (!value || value.trim() === '') return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}
```

### Navigation Data

```typescript
interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
  { label: 'Client Portal', href: '/client-portal' },
];
```

### SEO Page Metadata

```typescript
interface PageSEO {
  title: string;           // 30-70 chars
  description: string;     // 50-160 chars
  path: string;            // e.g., '/about'
  ogImage?: string;        // Open Graph image URL
}
```

### Services Data

```typescript
interface Service {
  id: string;
  title: string;
  description: string;     // max 200 chars
  benefits: string[];      // 3-6 items
}

const SERVICES: Service[] = [
  { id: 'individual-tax', title: 'Individual Tax Preparation', ... },
  { id: 'business-tax', title: 'Business Tax Preparation', ... },
  { id: 'tax-planning', title: 'Tax Planning', ... },
  { id: 'bookkeeping', title: 'Bookkeeping', ... },
  { id: 'payroll', title: 'Payroll Services', ... },
  { id: 'accounting', title: 'Accounting Services', ... },
  { id: 'irs-assistance', title: 'IRS Assistance / Tax Resolution', ... },
];
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Service data invariants

*For any* Service object in the services array, the description SHALL have a length of at most 200 characters, and the benefits array SHALL contain between 3 and 6 items (inclusive).

**Validates: Requirements 6.2**

### Property 2: Contact form field validation correctness

*For any* string input to each field validator:
- `validateName` SHALL return an error for any string that is empty, contains only whitespace, or exceeds 100 characters, and SHALL return null for any string with at least one non-whitespace character and length ≤ 100.
- `validateEmail` SHALL return an error for any string that is empty, contains only whitespace, exceeds 254 characters, or does not match the pattern `[non-whitespace]@[non-whitespace].[non-whitespace]`, and SHALL return null for any string that satisfies all constraints.
- `validatePhone` SHALL return an error for any string exceeding 20 characters, and SHALL return null otherwise.
- `validateMessage` SHALL return an error for any string that is empty, contains only whitespace, or exceeds 2000 characters, and SHALL return null for any string with at least one non-whitespace character and length ≤ 2000.

**Validates: Requirements 7.1, 7.2, 7.3**

### Property 3: Composite form validation aggregation

*For any* `ContactFormData` object, `validateContactForm` SHALL return a `ContactFormErrors` object where each field key is present if and only if the corresponding individual field validator returns a non-null error for that field's value.

**Validates: Requirements 7.6**

### Property 4: URL validation

*For any* string value, `isValidUrl` SHALL return `true` if and only if the value is a non-empty string that can be successfully parsed by the `URL` constructor. For any value that is null, undefined, empty, whitespace-only, or not parseable as a URL, it SHALL return `false`.

**Validates: Requirements 8.4, 8.5**

### Property 5: Configuration validation detects missing required fields

*For any* `SiteConfig` object where at least one required field (businessName, phone, email, address.street, address.city, address.state, address.zip, or officeHours) is empty, undefined, or whitespace-only, `validateConfig` SHALL throw an Error whose message includes the name of the missing field.

**Validates: Requirements 10.5**

### Property 6: SEO metadata length constraints

*For any* `PageSEO` object produced by the SEO metadata generation functions, the title SHALL have a length between 30 and 70 characters (inclusive) and the description SHALL have a length between 50 and 160 characters (inclusive).

**Validates: Requirements 11.1**

### Property 7: JSON-LD LocalBusiness schema completeness

*For any* valid `SiteConfig` object (one that passes `validateConfig`), the generated LocalBusiness JSON-LD output SHALL contain the properties: `name`, `telephone`, `email`, `address` (with streetAddress, addressLocality, addressRegion, postalCode), and `openingHours`, all sourced from the corresponding config fields.

**Validates: Requirements 11.7**

## Error Handling

### Contact Form Errors

| Scenario | Behavior |
|----------|----------|
| Client-side validation failure | Display inline error messages adjacent to each invalid field via `aria-describedby`. Do not submit. |
| Server action returns error | Display a general error banner above the form. Preserve all entered data in form fields. |
| Network failure during submission | Catch in the client component, display error banner, preserve data. |
| Server action returns success | Clear form, display success confirmation message. |

### Configuration Errors

| Scenario | Behavior |
|----------|----------|
| Required config field missing | `validateConfig()` throws at build time → `next build` fails with descriptive error. |
| `NEXT_PUBLIC_TAXDOME_URL` not set | Build succeeds; fallback to default value in config (may be empty string). |
| TaxDome URL invalid or empty at render time | Client Portal page hides the button and shows "portal unavailable" message. |

### Navigation Errors

| Scenario | Behavior |
|----------|----------|
| Unknown route | Next.js `not-found.tsx` renders custom 404 with heading + link to Home. |
| Active link detection on non-primary route | No nav link highlighted (e.g., `/privacy-policy`). |

### SEO Errors

| Scenario | Behavior |
|----------|----------|
| Page metadata missing title/description | Build-time validation in `seo.ts` helper throws if length constraints violated. |

## Testing Strategy

### Unit Tests (Example-Based)

Focus on specific scenarios and edge cases that don't benefit from randomized input:

- **Component rendering**: Each page renders without errors; sections appear in correct order
- **Navigation**: Active link highlighting for each route; no active link on non-primary routes
- **Mobile nav**: Open/close behavior, focus management, Escape key handling
- **Contact form UI states**: Success message on valid submit, error preservation on failure
- **Footer**: Conditional omission of missing fields, dynamic copyright year
- **Client Portal**: Button rendered with correct attributes when URL valid; unavailable message when invalid
- **404 page**: Renders heading and home link
- **SEO**: robots.txt content, sitemap.xml content, canonical URLs, OG/Twitter tags present

### Property-Based Tests

Use **fast-check** as the PBT library (TypeScript/JavaScript ecosystem). Each property test runs a minimum of 100 iterations.

| Property | Test Target | Generator Strategy |
|----------|------------|-------------------|
| 1: Service data invariants | `SERVICES` constant + any arbitrary Service objects | Generate Service objects with random description lengths (0-500) and benefit arrays (0-10 items) |
| 2: Field validation | `validateName`, `validateEmail`, `validatePhone`, `validateMessage` | Generate arbitrary strings (including whitespace-only, unicode, max-length+1, empty) |
| 3: Composite validation | `validateContactForm` | Generate `ContactFormData` with random valid/invalid field combinations |
| 4: URL validation | `isValidUrl` | Generate arbitrary strings, valid URLs (http/https + domain), null, undefined, empty |
| 5: Config validation | `validateConfig` | Generate `SiteConfig` objects with random fields set to empty/undefined |
| 6: SEO metadata | SEO generation functions | Generate page names/descriptions of varying lengths |
| 7: JSON-LD generation | `generateLocalBusinessSchema` | Generate valid SiteConfig objects and verify output structure |

**Configuration:**
- Library: `fast-check` (latest)
- Iterations: 100 minimum per property (`numRuns: 100`)
- Tag format: `// Feature: hammond-smith-website, Property {N}: {title}`

### Integration / E2E Tests

- **Accessibility**: Run axe-core on each rendered page
- **Responsive layout**: Visual regression at 320px, 768px, 1024px, 1440px
- **Full navigation flow**: Navigate through all pages, verify correct content loads
- **Contact form submission**: End-to-end with mocked server action

### Build Verification (Smoke Tests)

- `next build` exits with code 0
- TypeScript strict mode passes
- All pages generate static HTML (no dynamic routes)
- `robots.txt` and `sitemap.xml` are generated
- Lighthouse CI score ≥ 95

### Accessibility Testing

- Automated: axe-core integration in unit tests for each page
- Manual: Screen reader verification (VoiceOver/NVDA), keyboard-only navigation walkthrough
- Note: Full WCAG 2.2 AA validation requires manual testing with assistive technologies and expert accessibility review
