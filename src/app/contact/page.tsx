/**
 * Contact page for Hammond & Smith LLC.
 * Displays a contact form and business information.
 *
 * Requirements: 7.1-7.8, 12.5
 */

import type { Metadata } from "next";
import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { ContactForm } from "@/components/pages/contact/ContactForm";
import siteConfig from "@/lib/siteConfig";
import { generatePageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.contact);

export default function ContactPage() {
  const { phone, email, address, officeHours } = siteConfig;

  return (
    <>
      {/* Hero Header */}
      <SectionWrapper className="text-center">
        <h1 className="text-display-lg-mobile md:text-display-lg text-primary">
          Get In Touch
        </h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto mt-4">
          Have questions about our services or ready to schedule a consultation?
          We&apos;d love to hear from you. Fill out the form below or reach out
          directly.
        </p>
      </SectionWrapper>

      {/* Main Content: 2-col on lg, 1-col on mobile */}
      <SectionWrapper className="!pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Contact Form */}
          <div>
            <h2 className="text-headline-md text-primary mb-6">
              Send Us a Message
            </h2>
            <ContactForm />
          </div>

          {/* Right: Business Info */}
          <div className="space-y-8">
            <h2 className="text-headline-md text-primary mb-6">
              Business Information
            </h2>

            {/* Phone */}
            <div>
              <h3 className="text-label-lg uppercase tracking-wider text-on-surface-variant mb-1">
                Phone
              </h3>
              <a
                href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                className="text-body-md text-primary hover:underline"
              >
                {phone}
              </a>
            </div>

            {/* Email */}
            <div>
              <h3 className="text-label-lg uppercase tracking-wider text-on-surface-variant mb-1">
                Email
              </h3>
              <a
                href={`mailto:${email}`}
                className="text-body-md text-primary hover:underline"
              >
                {email}
              </a>
            </div>

            {/* Office Hours */}
            <div>
              <h3 className="text-label-lg uppercase tracking-wider text-on-surface-variant mb-1">
                Office Hours
              </h3>
              <dl className="text-body-md text-on-surface space-y-1">
                {officeHours.map((entry) => (
                  <div key={entry.days} className="flex gap-2">
                    <dt className="font-medium">{entry.days}:</dt>
                    <dd>{entry.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
