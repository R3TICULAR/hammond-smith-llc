import Link from "next/link";

/**
 * Bento grid services section with Stitch design tokens.
 * 3 cols x 2 rows on desktop, responsive on mobile.
 */
export function BentoServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-background" aria-label="Our services">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-label-lg text-surface-tint uppercase tracking-wider mb-2">
            Expertise
          </p>
          <h2 className="text-headline-lg text-on-surface">
            Core Financial Disciplines
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[minmax(200px,auto)]">
          {/* Individual Tax — Full height left column */}
          <div className="md:row-span-2 bg-card border border-outline-variant rounded-lg p-8 flex flex-col justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center mb-6">
                <svg className="w-6 h-6 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-headline-md text-on-surface mb-3">Individual Tax</h3>
              <p className="text-body-md text-on-surface-variant mb-6">
                Personalized federal and state tax return preparation, maximizing
                deductions and ensuring full compliance for individuals and families.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-surface-tint mt-1">✓</span>
                  <span className="text-body-sm text-on-surface-variant">Maximize eligible deductions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-surface-tint mt-1">✓</span>
                  <span className="text-body-sm text-on-surface-variant">Federal &amp; state filing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-surface-tint mt-1">✓</span>
                  <span className="text-body-sm text-on-surface-variant">Year-round support</span>
                </li>
              </ul>
            </div>
            <Link
              href="/services"
              className="mt-6 text-label-lg text-surface-tint hover:text-primary transition-colors"
            >
              Learn more →
            </Link>
          </div>

          {/* Corporate Tax — 2 col span top right */}
          <div className="md:col-span-2 bg-primary rounded-lg p-8 flex flex-col md:flex-row md:items-center md:justify-between hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div className="flex-1">
              <h3 className="text-headline-md text-white mb-3">Corporate Tax</h3>
              <p className="text-body-md text-white/80 max-w-md">
                Comprehensive tax preparation for small businesses, partnerships, and
                corporations tailored to your entity type and industry.
              </p>
            </div>
            {/* Stat card */}
            <div className="mt-6 md:mt-0 md:ml-8 bg-primary-container rounded-lg p-6 text-center min-w-[140px]">
              <p className="text-display-lg-mobile text-primary-fixed">99.8%</p>
              <p className="text-label-md text-on-primary-container">Accuracy Rate</p>
            </div>
          </div>

          {/* Bookkeeping — surface container */}
          <div className="bg-surface-container rounded-lg p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-on-surface-variant" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-headline-md text-on-surface mb-2">Bookkeeping</h3>
            <p className="text-body-sm text-on-surface-variant">
              Accurate, timely bookkeeping that keeps your records organized and audit-ready.
            </p>
          </div>

          {/* Audit Support — tertiary */}
          <div className="bg-tertiary rounded-lg p-8 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
            <div className="w-10 h-10 rounded-lg bg-tertiary-container flex items-center justify-center mb-4">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-headline-md text-white mb-2">Audit Support</h3>
            <p className="text-body-sm text-white/80">
              Expert representation and resolution for IRS notices, audits, and tax liabilities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
