import { describe, it, expect } from 'vitest';
import {
  isValidUrl,
  validateName,
  validateEmail,
  validatePhone,
  validateMessage,
  validateContactForm,
} from './validation';

describe('isValidUrl', () => {
  it('returns true for a valid https URL', () => {
    expect(isValidUrl('https://example.com')).toBe(true);
  });

  it('returns true for a valid http URL', () => {
    expect(isValidUrl('http://example.com/path')).toBe(true);
  });

  it('returns true for a URL with port and path', () => {
    expect(isValidUrl('https://app.taxdome.com:443/portal')).toBe(true);
  });

  it('returns false for null', () => {
    expect(isValidUrl(null)).toBe(false);
  });

  it('returns false for undefined', () => {
    expect(isValidUrl(undefined)).toBe(false);
  });

  it('returns false for an empty string', () => {
    expect(isValidUrl('')).toBe(false);
  });

  it('returns false for a whitespace-only string', () => {
    expect(isValidUrl('   ')).toBe(false);
  });

  it('returns false for a plain string that is not a URL', () => {
    expect(isValidUrl('not-a-url')).toBe(false);
  });

  it('returns false for a string missing a protocol', () => {
    expect(isValidUrl('example.com')).toBe(false);
  });
});

describe('validateName', () => {
  it('returns error for empty string', () => {
    expect(validateName('')).toBe('Name is required');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateName('   ')).toBe('Name is required');
  });

  it('returns error for string exceeding 100 characters', () => {
    const longName = 'a'.repeat(101);
    expect(validateName(longName)).toBe('Name must be 100 characters or less');
  });

  it('returns null for valid name', () => {
    expect(validateName('John Doe')).toBeNull();
  });

  it('returns null for name at exactly 100 characters', () => {
    expect(validateName('a'.repeat(100))).toBeNull();
  });
});

describe('validateEmail', () => {
  it('returns error for empty string', () => {
    expect(validateEmail('')).toBe('Email is required');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateEmail('   ')).toBe('Email is required');
  });

  it('returns error for string exceeding 254 characters', () => {
    const longEmail = 'a'.repeat(250) + '@b.co';
    expect(validateEmail(longEmail)).toBe('Email must be 254 characters or less');
  });

  it('returns error for invalid email format', () => {
    expect(validateEmail('notanemail')).toBe('Please enter a valid email address');
  });

  it('returns error for email without domain', () => {
    expect(validateEmail('user@')).toBe('Please enter a valid email address');
  });

  it('returns null for valid email', () => {
    expect(validateEmail('user@example.com')).toBeNull();
  });
});

describe('validatePhone', () => {
  it('returns error for string exceeding 20 characters', () => {
    const longPhone = '1'.repeat(21);
    expect(validatePhone(longPhone)).toBe('Phone must be 20 characters or less');
  });

  it('returns null for empty string (phone is optional)', () => {
    expect(validatePhone('')).toBeNull();
  });

  it('returns null for valid phone number', () => {
    expect(validatePhone('555-123-4567')).toBeNull();
  });

  it('returns null for phone at exactly 20 characters', () => {
    expect(validatePhone('1'.repeat(20))).toBeNull();
  });
});

describe('validateMessage', () => {
  it('returns error for empty string', () => {
    expect(validateMessage('')).toBe('Message is required');
  });

  it('returns error for whitespace-only string', () => {
    expect(validateMessage('   ')).toBe('Message is required');
  });

  it('returns error for string exceeding 2000 characters', () => {
    const longMessage = 'a'.repeat(2001);
    expect(validateMessage(longMessage)).toBe('Message must be 2000 characters or less');
  });

  it('returns null for valid message', () => {
    expect(validateMessage('Hello, I need help with my taxes.')).toBeNull();
  });

  it('returns null for message at exactly 2000 characters', () => {
    expect(validateMessage('a'.repeat(2000))).toBeNull();
  });
});

describe('validateContactForm', () => {
  it('returns empty errors for valid form data', () => {
    const data = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '555-123-4567',
      message: 'I need help with my taxes.',
    };
    expect(validateContactForm(data)).toEqual({});
  });

  it('returns errors for all invalid fields', () => {
    const data = {
      name: '',
      email: 'invalid',
      phone: '1'.repeat(21),
      message: '',
    };
    const errors = validateContactForm(data);
    expect(errors.name).toBe('Name is required');
    expect(errors.email).toBe('Please enter a valid email address');
    expect(errors.phone).toBe('Phone must be 20 characters or less');
    expect(errors.message).toBe('Message is required');
  });

  it('returns errors only for invalid fields', () => {
    const data = {
      name: 'Jane',
      email: '',
      phone: '',
      message: 'Hello',
    };
    const errors = validateContactForm(data);
    expect(errors.name).toBeUndefined();
    expect(errors.email).toBe('Email is required');
    expect(errors.phone).toBeUndefined();
    expect(errors.message).toBeUndefined();
  });
});
