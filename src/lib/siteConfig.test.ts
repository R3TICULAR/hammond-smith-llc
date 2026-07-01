import { describe, it, expect } from 'vitest';
import { validateConfig, SiteConfig } from './siteConfig';

function createValidConfig(overrides: Partial<SiteConfig> = {}): SiteConfig {
  return {
    businessName: 'Hammond & Smith LLC',
    phone: '(555) 123-4567',
    email: 'info@hammondsmithllc.com',
    address: {
      street: '123 Main Street',
      city: 'Springfield',
      state: 'IL',
      zip: '62701',
    },
    officeHours: [{ days: 'Monday - Friday', hours: '9:00 AM - 5:00 PM' }],
    taxDomeUrl: 'https://app.taxdome.com',
    socialLinks: [],
    tagline: 'Trusted Tax Preparation & Accounting Services',
    siteUrl: 'https://hammondsmithllc.com',
    ...overrides,
  };
}

describe('validateConfig', () => {
  it('does not throw for a valid config', () => {
    expect(() => validateConfig(createValidConfig())).not.toThrow();
  });

  it('throws when businessName is empty', () => {
    expect(() => validateConfig(createValidConfig({ businessName: '' }))).toThrow(
      '[SiteConfig] Required field "businessName" is missing or empty.'
    );
  });

  it('throws when businessName is whitespace-only', () => {
    expect(() => validateConfig(createValidConfig({ businessName: '   ' }))).toThrow(
      '[SiteConfig] Required field "businessName" is missing or empty.'
    );
  });

  it('throws when phone is empty', () => {
    expect(() => validateConfig(createValidConfig({ phone: '' }))).toThrow(
      '[SiteConfig] Required field "phone" is missing or empty.'
    );
  });

  it('throws when email is empty', () => {
    expect(() => validateConfig(createValidConfig({ email: '' }))).toThrow(
      '[SiteConfig] Required field "email" is missing or empty.'
    );
  });

  it('throws when tagline is empty', () => {
    expect(() => validateConfig(createValidConfig({ tagline: '' }))).toThrow(
      '[SiteConfig] Required field "tagline" is missing or empty.'
    );
  });

  it('throws when siteUrl is empty', () => {
    expect(() => validateConfig(createValidConfig({ siteUrl: '' }))).toThrow(
      '[SiteConfig] Required field "siteUrl" is missing or empty.'
    );
  });

  it('throws when address.street is empty', () => {
    expect(() =>
      validateConfig(
        createValidConfig({
          address: { street: '', city: 'Springfield', state: 'IL', zip: '62701' },
        })
      )
    ).toThrow('[SiteConfig] Required address field "street" is missing or empty.');
  });

  it('throws when address.city is empty', () => {
    expect(() =>
      validateConfig(
        createValidConfig({
          address: { street: '123 Main St', city: '', state: 'IL', zip: '62701' },
        })
      )
    ).toThrow('[SiteConfig] Required address field "city" is missing or empty.');
  });

  it('throws when address.state is empty', () => {
    expect(() =>
      validateConfig(
        createValidConfig({
          address: { street: '123 Main St', city: 'Springfield', state: '', zip: '62701' },
        })
      )
    ).toThrow('[SiteConfig] Required address field "state" is missing or empty.');
  });

  it('throws when address.zip is empty', () => {
    expect(() =>
      validateConfig(
        createValidConfig({
          address: { street: '123 Main St', city: 'Springfield', state: 'IL', zip: '' },
        })
      )
    ).toThrow('[SiteConfig] Required address field "zip" is missing or empty.');
  });

  it('throws when officeHours is empty array', () => {
    expect(() => validateConfig(createValidConfig({ officeHours: [] }))).toThrow(
      '[SiteConfig] At least one officeHours entry is required.'
    );
  });

  it('passes with multiple officeHours entries', () => {
    expect(() =>
      validateConfig(
        createValidConfig({
          officeHours: [
            { days: 'Mon-Fri', hours: '9-5' },
            { days: 'Sat', hours: '10-2' },
          ],
        })
      )
    ).not.toThrow();
  });
});
