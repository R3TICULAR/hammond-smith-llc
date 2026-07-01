/**
 * Centralized site configuration for Hammond & Smith LLC
 * All business data is defined here and consumed by components across the site.
 *
 * Requirements: 10.1, 10.2, 10.3, 10.4, 10.5, 17.3, 17.5
 */

// Types defined locally until src/types/index.ts is available (task 1.2)
export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface OfficeHours {
  days: string;
  hours: string;
}

export interface SiteConfig {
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
  socialLinks: SocialLink[];
  tagline: string;
  siteUrl: string;
}

/**
 * Validates that all required fields in the site configuration are present and non-empty.
 * Throws descriptive errors for missing required fields.
 * Called at build time to halt builds with invalid configuration.
 */
export function validateConfig(config: SiteConfig): void {
  const requiredStringFields: (keyof SiteConfig)[] = [
    'businessName',
    'phone',
    'email',
    'tagline',
    'siteUrl',
  ];

  for (const field of requiredStringFields) {
    if (
      !config[field] ||
      (typeof config[field] === 'string' && (config[field] as string).trim() === '')
    ) {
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

/**
 * Site configuration object with all business data.
 * TaxDome URL is read from NEXT_PUBLIC_TAXDOME_URL env var with a fallback.
 */
const siteConfig: SiteConfig = {
  businessName: 'Hammond & Smith LLC',
  phone: '(555) 123-4567',
  email: 'info@hammondsmithllc.com',
  address: {
    street: '123 Main Street, Suite 200',
    city: 'Springfield',
    state: 'IL',
    zip: '62701',
  },
  officeHours: [
    { days: 'Monday - Friday', hours: '9:00 AM - 5:00 PM' },
    { days: 'Saturday', hours: '10:00 AM - 2:00 PM (Tax Season Only)' },
    { days: 'Sunday', hours: 'Closed' },
  ],
  taxDomeUrl: process.env.NEXT_PUBLIC_TAXDOME_URL || 'https://app.taxdome.com',
  socialLinks: [],
  tagline: 'Trusted Tax Preparation & Accounting Services',
  siteUrl: 'https://hammondsmithllc.com',
};

// Validate at import time (build-time for SSG)
validateConfig(siteConfig);

export default siteConfig;
