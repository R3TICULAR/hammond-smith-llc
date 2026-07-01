import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.services);

/* ─────────────────────────── Hero Section ─────────────────────────── */

function ServicesHero() {
  return (
    <section
      className="relative bg-surface-container-low py-20 md:py-28 overflow-hidden"
      aria-label="Services hero"
    >
      {/* Subtle dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--on-surface) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left column */}
          <div>
            <p className="text-label-lg uppercase tracking-widest text-surface-tint mb-4">
              Our Expertise
            </p>
            <h1 className="text-display-lg-mobile md:text-display-lg text-on-surface mb-6">
              Meticulous Tax Strategy &amp; Financial Stewardship
            </h1>
            <p className="text-body-lg text-on-surface-variant mb-8 max-w-lg">
              Four decades of precision planning, proactive compliance, and
              fiduciary care—tailored for individuals and enterprises who demand
              excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services-grid"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground text-label-lg rounded-lg hover:bg-primary/90 transition-colors"
              >
                Explore Practices
              </a>
              <Link
                href="/client-portal"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary text-label-lg rounded-lg hover:bg-primary/5 transition-colors"
              >
                Client Portal
              </Link>
            </div>
          </div>

          {/* Right column — image placeholder with floating stat card */}
          <div className="relative">
            <div
              className="aspect-[4/3] rounded-xl bg-surface-container-high flex items-center justify-center"
              role="img"
              aria-label="Professional tax advisory office"
            >
              <span className="text-label-lg text-on-surface-variant">
                Image Placeholder
              </span>
            </div>
            {/* Floating glass card */}
            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 bg-white/80 backdrop-blur-md border border-outline-variant rounded-xl px-6 py-4 shadow-lg">
              <p className="text-headline-lg text-primary">40+</p>
              <p className="text-label-md text-on-surface-variant">
                Years Combined Experience
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Services Bento Grid ──────────────────────── */

function ServicesBentoGrid() {
  return (
    <section
      id="services-grid"
      className="py-20 md:py-28 bg-background"
      aria-label="Our services"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-headline-lg text-on-surface mb-4">
            Comprehensive Solutions
          </h2>
          <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            A full spectrum of financial services designed to protect your assets,
            ensure compliance, and accelerate sustainable growth.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Individual Tax Services — col-span-7 */}
          <article className="md:col-span-7 bg-card border border-outline-variant rounded-xl p-8 min-h-[400px] flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">
                Individual Tax Services
              </h3>
              <p className="text-body-md text-on-surface-variant mb-6 max-w-md">
                Personalized strategies for high-net-worth individuals, families,
                and trusts—maximizing deductions while maintaining rigorous
                compliance across all jurisdictions.
              </p>
              <ul className="space-y-3 mb-6" aria-label="Individual tax services checklist">
                {[
                  "High-Net-Worth Planning",
                  "Estate & Gift Tax Strategy",
                  "Multi-state Income Filing",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-surface-tint mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-body-sm text-on-surface-variant">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center text-label-lg text-surface-tint hover:text-primary transition-colors"
            >
              Request Consultation →
            </Link>
          </article>

          {/* Corporate Tax Planning — col-span-5 */}
          <article className="md:col-span-5 bg-primary rounded-xl p-8 flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="w-12 h-12 rounded-lg bg-primary-container flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-primary-fixed" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-headline-md text-white mb-3">
                Corporate Tax Planning
              </h3>
              <p className="text-body-md text-white/80">
                Strategic tax architecture for S-Corps, C-Corps, partnerships,
                and LLCs. We engineer entity structures that minimize liability
                while enabling growth.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-primary text-label-lg rounded-lg hover:bg-white/90 transition-colors mt-6"
            >
              Partner With Us
            </Link>
          </article>

          {/* Small Business Bookkeeping — col-span-5 */}
          <article className="md:col-span-5 bg-surface-container-high rounded-xl p-8 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-on-surface-variant" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">
                Small Business Bookkeeping
              </h3>
              <p className="text-body-md text-on-surface-variant">
                Accurate, timely financial record-keeping that keeps your books
                organized, audit-ready, and tax-season-proof—so you can focus on
                running your business.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border-2 border-on-surface text-on-surface text-label-lg rounded-lg hover:bg-on-surface/5 transition-colors mt-6"
            >
              View Packages
            </Link>
          </article>

          {/* IRS Audit Support — col-span-7 */}
          <article className="md:col-span-7 bg-card border border-outline-variant rounded-xl p-8 flex flex-col md:flex-row md:items-center gap-8">
            <div className="flex-1">
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">
                IRS Audit Support
              </h3>
              <p className="text-body-md text-on-surface-variant mb-6">
                Expert representation and resolution when you need it most.
                From notice response to full audit defense, we protect your
                rights and minimize exposure.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-label-lg rounded-lg hover:bg-primary/90 transition-colors"
              >
                Immediate Response Request
              </Link>
            </div>
            {/* Image placeholder */}
            <div
              className="w-full md:w-48 aspect-square rounded-lg bg-surface-container-high flex items-center justify-center shrink-0"
              role="img"
              aria-label="Audit support process illustration"
            >
              <span className="text-label-md text-on-surface-variant">Image</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}


/* ─────────────────────── Process Section ──────────────────────────── */

function ProcessSection() {
  const phases = [
    {
      number: "01",
      title: "Discovery",
      description:
        "We begin with a comprehensive review of your financial landscape—assets, liabilities, goals, and risk tolerance.",
    },
    {
      number: "02",
      title: "Strategic Mapping",
      description:
        "Our team architects a bespoke plan aligning tax efficiency, compliance, and long-term wealth objectives.",
    },
    {
      number: "03",
      title: "Execution",
      description:
        "Precise implementation with real-time adjustments, ensuring every deadline is met and every opportunity captured.",
    },
    {
      number: "04",
      title: "Stewardship",
      description:
        "Ongoing monitoring, quarterly reviews, and proactive recalibration as regulations and circumstances evolve.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-primary" aria-label="Our process">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="mb-12">
          <p className="text-label-lg uppercase tracking-widest text-white/60 mb-4">
            Our Methodology
          </p>
          <h2 className="text-headline-lg text-white">The Hammond & Smith Protocol</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {phases.map((phase) => (
            <div key={phase.number} className="border-t border-white/20 pt-6">
              <p className="text-label-lg uppercase text-white/40 mb-3">
                Phase {phase.number}
              </p>
              <h3 className="text-headline-md text-white mb-3">{phase.title}</h3>
              <p className="text-body-sm text-white/60">{phase.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ──────────────────── FAQ / Trust Section ─────────────────────────── */

function FAQTrustSection() {
  const faqs = [
    {
      question: "What documents do I need for my first consultation?",
      answer:
        "Bring your most recent tax returns (2-3 years), W-2s or 1099s, investment statements, and any IRS correspondence. We'll provide a complete checklist upon scheduling.",
    },
    {
      question: "How does your fee structure work?",
      answer:
        "We offer transparent, fixed-fee engagements based on complexity—never hourly billing surprises. Your quote is provided upfront after our discovery meeting.",
    },
    {
      question: "Can you handle multi-state or international filings?",
      answer:
        "Absolutely. Our team routinely manages multi-state compliance, expatriate returns, and cross-border planning for individuals and businesses alike.",
    },
    {
      question: "What is your response time for IRS notices?",
      answer:
        "We acknowledge IRS correspondence within 24 hours and begin formal response preparation within 48 hours of engagement.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background" aria-label="FAQ and testimonials">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Left — FAQ */}
          <div>
            <h2 className="text-headline-lg text-on-surface mb-8">
              Legacy of Reliability
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border border-outline-variant rounded-lg"
                >
                  <summary className="cursor-pointer px-6 py-4 text-body-md text-on-surface font-medium flex items-center justify-between list-none">
                    <span>{faq.question}</span>
                    <svg
                      className="w-5 h-5 text-on-surface-variant shrink-0 ml-4 transition-transform group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="px-6 pb-4 text-body-sm text-on-surface-variant">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>

          {/* Right — Testimonial + Stats */}
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-8 flex flex-col justify-between">
            <div>
              <blockquote className="text-body-lg text-on-surface italic mb-6">
                &ldquo;Hammond &amp; Smith transformed our tax strategy. Their meticulous
                approach saved us six figures in our first year. We trust them
                implicitly with our entire financial portfolio.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4 mb-8">
                {/* Partner photo placeholder */}
                <div
                  className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center shrink-0"
                  role="img"
                  aria-label="Client testimonial photo"
                >
                  <span className="text-label-md text-on-surface-variant">JS</span>
                </div>
                <div>
                  <p className="text-label-lg text-on-surface">Jonathan Sterling</p>
                  <p className="text-body-sm text-on-surface-variant">CEO, Sterling Ventures</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6 border-t border-outline-variant pt-6">
              <div>
                <p className="text-headline-lg text-primary">99.8%</p>
                <p className="text-label-md text-on-surface-variant">Accuracy Rate</p>
              </div>
              <div>
                <p className="text-headline-lg text-primary">1,500+</p>
                <p className="text-label-md text-on-surface-variant">Active Portfolios</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── CTA Section ──────────────────────────────── */

function ServicesCTA() {
  return (
    <section className="py-16 md:py-20 bg-background" aria-label="Call to action">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="bg-primary rounded-2xl px-8 py-16 md:px-16 md:py-20 text-center">
          <h2 className="text-headline-lg text-white mb-4">
            Begin Your Fiscal Refinement
          </h2>
          <p className="text-body-lg text-white/80 max-w-2xl mx-auto mb-10">
            Connect with our senior partners for a confidential assessment of
            your tax position and financial objectives.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary text-label-lg rounded-lg hover:bg-white/90 transition-colors"
          >
            Schedule Engagement
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Page Export ───────────────────────────────── */

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesBentoGrid />
      <ProcessSection />
      <FAQTrustSection />
      <ServicesCTA />
    </>
  );
}
