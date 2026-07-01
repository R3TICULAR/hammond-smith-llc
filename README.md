# Hammond & Smith LLC

A modern, professional marketing website for Hammond & Smith LLC — a family-owned tax preparation and accounting firm. Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, and shadcn/ui. Deployed on Vercel.

## Getting Started

### Prerequisites

- Node.js 18.18 or later
- npm 9+

### Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm test` | Run tests (Vitest) |
| `npm run lint` | Run ESLint |

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_TAXDOME_URL` | TaxDome client portal URL | No | `https://app.taxdome.com` |

If `NEXT_PUBLIC_TAXDOME_URL` is not set at build time, the site falls back to the default value defined in `src/lib/siteConfig.ts`.

## Project Structure

```
src/
├── app/                     # Next.js App Router pages and layouts
│   ├── about/               # About page
│   ├── client-portal/       # Client Portal page
│   ├── contact/             # Contact page with server actions
│   ├── privacy-policy/      # Privacy Policy page
│   ├── services/            # Services page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   ├── not-found.tsx        # Custom 404 page
│   ├── globals.css          # Global styles and design tokens
│   ├── robots.ts            # robots.txt generation
│   └── sitemap.ts           # sitemap.xml generation
├── components/
│   ├── layout/              # Site-wide layout components (Header, Footer, Nav)
│   ├── shared/              # Reusable components (ServiceCard, CTAButton, SectionWrapper)
│   ├── pages/               # Page-specific components (home/, contact/, client-portal/)
│   └── ui/                  # shadcn/ui primitives (button, input, label, sheet, textarea)
├── lib/                     # Utilities and configuration
│   ├── siteConfig.ts        # Centralized business information
│   ├── seo.ts               # SEO metadata helpers
│   ├── constants.ts         # App constants
│   ├── utils.ts             # General utilities
│   └── validation.ts        # Form validation logic
└── types/                   # TypeScript type definitions
    └── index.ts
```

## Configuration

All business information is centralized in `src/lib/siteConfig.ts`. This includes:

- Business name, phone, email, and address
- Office hours
- TaxDome portal URL
- Social media links
- Site tagline and URL

To update business details, edit `siteConfig.ts` and rebuild. Changes propagate to every component that references business data — no need to modify individual components.

The configuration is validated at build time. Missing required fields will cause the build to fail with a descriptive error message.

## Deployment

This project is configured for deployment on [Vercel](https://vercel.com).

### Steps

1. Push the repository to GitHub.
2. Connect the GitHub repo to Vercel via the Vercel dashboard.
3. Set any environment variables (e.g. `NEXT_PUBLIC_TAXDOME_URL`) in the Vercel project settings under **Settings → Environment Variables**.
4. Vercel automatically deploys on every push to the `main` branch.

No custom server or standalone output configuration is required — the default Next.js build works out of the box on Vercel.

## Design System

The visual design uses a Stitch-based Material Design 3 inspired palette defined as CSS custom properties in `src/app/globals.css`. Key design tokens include:

- **Colors** — Deep forest green primary (`#002c1f`), mint/seafoam accent (`#b8eed6`), and neutral surface tones
- **Typography** — Two font families (sans and heading) with a scale from `text-body-sm` (14px) to `text-display-lg` (48px)
- **Spacing** — Consistent spacing tokens based on an 8px base unit (`--spacing-base: 8px`)
- **Border radius** — Configurable via `--radius` with proportional scale variants (sm through 4xl)

All interactive components use shadcn/ui to maintain consistent styling across buttons, form inputs, dialogs, and menus. Animations are limited to opacity and transform transitions (≤300ms) and are automatically disabled when the user has `prefers-reduced-motion` enabled.
