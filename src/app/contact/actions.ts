"use server";

import { validateContactForm } from "@/lib/validation";
import type { ContactFormData } from "@/types";

export interface ContactFormState {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export async function submitContactForm(
  data: ContactFormData
): Promise<ContactFormState> {
  // Server-side validation
  const errors = validateContactForm(data);
  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please correct the errors below.",
      errors: errors as Record<string, string>,
    };
  }

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // In a real implementation, this would send an email or save to a database.
  // For now, we return success.
  return {
    success: true,
    message: "Thank you! We'll be in touch soon.",
  };
}
