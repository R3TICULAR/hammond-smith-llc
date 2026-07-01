import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.about);

/**
 * Partner data for the About/Team page.
 */
interface ExecutivePartner {
  name: string;
  credentials: string;
  role: string;
  description: string;
}

const executivePartners: ExecutivePartner[] = [
  {
    name: "Denizejoice Hammond",
    credentials: "CPA",
    role: "Managing Partner",
    description:
      "With over 15 years of experience spanning federal audit leadership, indirect cost analysis, and financial oversight, Denizejoice brings a depth of expertise rooted in precision and regulatory excellence. Her career includes senior roles at the National Institutes of Health, Amtrak, and KPMG, where she led complex audit engagements, managed multi-million dollar cost reviews, and guided cross-functional teams. She holds CPA licensure in Maryland and Washington, DC, and brings a meticulous, compliance-first approach to every client engagement.",
  },
  {
    name: "Kessie Smith",
    credentials: "EA",
    role: "Senior Partner",
    description:
      "Kessie brings a strategic, people-centered approach to financial services built on a career leading high-impact operations at Apple, PayPal, and multiple growth-stage companies. Known for translating complex business objectives into clear execution plans, she partners closely with clients to align tax strategy with their broader financial goals. Her builder mindset and relationship-driven approach ensure every client receives personalized, forward-thinking guidance tailored to their unique circumstances.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="py-[64px] md:py-[80px]" aria-label="About hero">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16 text-center">
          <h1 className="text-display-lg-mobile md:text-display-lg text-primary mb-6">
            Expertise You Can Trust
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            Hammond &amp; Smith is a family-owned tax preparation and accounting
            firm built on the principles of precision, integrity, and personalized
            client care. Our partners bring decades of combined experience across
            federal taxation, audit leadership, and strategic financial planning.
          </p>
        </div>
      </section>

      {/* Executive Partners Section */}
      <section className="py-20 md:py-28" aria-labelledby="executive-partners-heading">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          {/* Section Divider */}
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-outline-variant" />
            <h2
              id="executive-partners-heading"
              className="text-label-lg uppercase tracking-widest text-outline"
            >
              Our Partners
            </h2>
            <div className="flex-1 h-px bg-outline-variant" />
          </div>

          {/* Partner Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {executivePartners.map((partner) => (
              <article
                key={partner.name}
                className="bg-surface-container-lowest rounded-xl border border-outline-variant flex flex-col md:flex-row overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Image Placeholder */}
                <div className="md:w-2/5 aspect-[3/4] md:aspect-auto bg-primary-container relative flex-shrink-0">
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    role="img"
                    aria-label={`Photo of ${partner.name}`}
                  >
                    <svg
                      className="w-16 h-16 text-on-primary-container/40"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
                  <span className="inline-block w-fit text-label-md bg-primary-fixed text-accent-foreground px-3 py-1 rounded-full mb-3">
                    {partner.role}
                  </span>
                  <h3 className="text-headline-md text-primary mb-2">
                    {partner.name}, {partner.credentials}
                  </h3>
                  <p className="text-body-md text-on-surface-variant leading-relaxed">
                    {partner.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28" aria-label="Get in touch">
        <div className="max-w-[1280px] mx-auto px-6 md:px-16">
          <div className="relative bg-primary rounded-xl p-10 md:p-16 text-center overflow-hidden">
            {/* Dot pattern overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
              aria-hidden="true"
            />

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-headline-lg text-white mb-4">
                Ready to Work With Us?
              </h2>
              <p className="text-body-lg text-white/80 max-w-2xl mx-auto mb-10">
                Whether you need individual tax preparation, business advisory, or
                strategic financial planning, Hammond &amp; Smith is here to help.
                Let&apos;s start a conversation.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary text-label-lg rounded-lg hover:bg-white/90 transition-colors"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
