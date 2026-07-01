import type { ContactFormData, ContactFormErrors } from "@/types";

/**
 * URL validation utility for the Client Portal and other URL checks.
 */
export function isValidUrl(value: string | null | undefined): boolean {
  if (!value || value.trim() === '') return false;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function validateName(value: string): string | null {
  if (!value.trim()) return "Name is required";
  if (value.length > 100) return "Name must be 100 characters or less";
  return null;
}

export function validateEmail(value: string): string | null {
  if (!value.trim()) return "Email is required";
  if (value.length > 254) return "Email must be 254 characters or less";
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) return "Please enter a valid email address";
  return null;
}

export function validatePhone(value: string): string | null {
  if (value.length > 20) return "Phone must be 20 characters or less";
  return null;
}

export function validateMessage(value: string): string | null {
  if (!value.trim()) return "Message is required";
  if (value.length > 2000) return "Message must be 2000 characters or less";
  return null;
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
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
