"use client";

/**
 * Contact form client component with validation and server action submission.
 *
 * Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 12.5
 */

import { useState } from "react";
import { validateContactForm } from "@/lib/validation";
import { submitContactForm } from "@/app/contact/actions";
import type { ContactFormData, ContactFormErrors, FormStatus } from "@/types";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverMessage, setServerMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name as keyof ContactFormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof ContactFormErrors];
        return next;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Client-side validation
    const validationErrors = validateContactForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setStatus("success");
        setServerMessage(result.message);
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus("error");
        setServerMessage(
          result.message || "Something went wrong. Please try again."
        );
        if (result.errors) {
          setErrors(result.errors as ContactFormErrors);
        }
      }
    } catch {
      setStatus("error");
      setServerMessage(
        "Unable to send your message. Please try again later."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="rounded-lg bg-primary-fixed/20 border border-primary-fixed p-6 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="text-body-lg text-on-surface font-medium">
          {serverMessage}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === "error" && serverMessage && (
        <div
          className="rounded-lg bg-destructive/10 border border-destructive p-4"
          role="alert"
          aria-live="polite"
        >
          <p className="text-body-md text-destructive">{serverMessage}</p>
        </div>
      )}

      {/* Name field */}
      <div className="space-y-2">
        <label
          htmlFor="contact-name"
          className="text-label-lg uppercase tracking-wider text-on-surface-variant block"
        >
          Name <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          maxLength={100}
          value={formData.name}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="w-full bg-surface-container-low border border-outline-variant rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Your full name"
        />
        {errors.name && (
          <p
            id="contact-name-error"
            className="text-body-sm text-destructive"
            role="alert"
          >
            {errors.name}
          </p>
        )}
      </div>

      {/* Email field */}
      <div className="space-y-2">
        <label
          htmlFor="contact-email"
          className="text-label-lg uppercase tracking-wider text-on-surface-variant block"
        >
          Email <span aria-hidden="true">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          maxLength={254}
          value={formData.email}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className="w-full bg-surface-container-low border border-outline-variant rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="your@email.com"
        />
        {errors.email && (
          <p
            id="contact-email-error"
            className="text-body-sm text-destructive"
            role="alert"
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone field */}
      <div className="space-y-2">
        <label
          htmlFor="contact-phone"
          className="text-label-lg uppercase tracking-wider text-on-surface-variant block"
        >
          Phone <span className="text-body-sm normal-case tracking-normal">(optional)</span>
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          maxLength={20}
          value={formData.phone}
          onChange={handleChange}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          className="w-full bg-surface-container-low border border-outline-variant rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="(555) 123-4567"
        />
        {errors.phone && (
          <p
            id="contact-phone-error"
            className="text-body-sm text-destructive"
            role="alert"
          >
            {errors.phone}
          </p>
        )}
      </div>

      {/* Message field */}
      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="text-label-lg uppercase tracking-wider text-on-surface-variant block"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          maxLength={2000}
          rows={5}
          value={formData.message}
          onChange={handleChange}
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          className="w-full bg-surface-container-low border border-outline-variant rounded px-4 py-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:outline-none focus:ring-2 focus:ring-ring resize-y"
          placeholder="How can we help you?"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="text-body-sm text-destructive"
            role="alert"
          >
            {errors.message}
          </p>
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-primary text-white uppercase tracking-widest font-semibold py-3 px-6 rounded transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        {status === "submitting" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
