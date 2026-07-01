import type { Metadata } from "next";
import { generatePageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.privacyPolicy);

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto py-[var(--spacing-stack-xl)] px-6 md:px-16">
      <h1 className="text-headline-lg text-primary mb-[var(--spacing-stack-lg)]">
        Privacy Policy
      </h1>

      <p className="text-body-lg text-on-surface-variant mb-[var(--spacing-stack-lg)]">
        This privacy policy is a placeholder. Hammond &amp; Smith LLC is
        committed to protecting your personal information. A comprehensive
        privacy policy will be published here prior to site launch.
      </p>

      <section className="mb-[var(--spacing-stack-lg)]">
        <h2 className="text-headline-md text-primary mb-[var(--spacing-stack-md)]">
          Information Collection
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Details about what information we collect and how we collect it will be
          outlined here. This may include information you provide directly,
          information collected automatically, and information from third-party
          sources.
        </p>
      </section>

      <section className="mb-[var(--spacing-stack-lg)]">
        <h2 className="text-headline-md text-primary mb-[var(--spacing-stack-md)]">
          Data Usage
        </h2>
        <p className="text-body-md text-on-surface-variant">
          Information about how we use your data will be described here. This
          includes how we use personal information to provide services, improve
          our offerings, and communicate with you.
        </p>
      </section>

      <section className="mb-[var(--spacing-stack-lg)]">
        <h2 className="text-headline-md text-primary mb-[var(--spacing-stack-md)]">
          Contact Information
        </h2>
        <p className="text-body-md text-on-surface-variant">
          If you have questions about this privacy policy or our data practices,
          please contact us. Full contact details and procedures for data
          requests will be provided here.
        </p>
      </section>
    </div>
  );
}
