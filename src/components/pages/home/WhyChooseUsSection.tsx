/**
 * Why Choose Us section — 2-column layout on surface-container-high bg.
 * Left: image placeholder with overlay text.
 * Right: label + headline + description + value props.
 */
export function WhyChooseUsSection() {
  return (
    <section
      className="py-20 md:py-28 bg-surface-container-high"
      aria-label="Why choose us"
    >
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Image placeholder with overlay */}
          <div className="relative aspect-square rounded-lg overflow-hidden bg-primary-container">
            <div
              className="absolute inset-0 flex items-end p-8"
              role="img"
              aria-label="Hammond & Smith team office"
            >
              <div className="bg-black/40 backdrop-blur-sm rounded-lg p-6">
                <p className="text-display-lg-mobile text-white font-bold">25+</p>
                <p className="text-body-lg text-white/90">Years of Modern Legacy</p>
              </div>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <p className="text-label-lg text-surface-tint uppercase tracking-wider mb-2">
              Why Us
            </p>
            <h2 className="text-headline-lg text-on-surface mb-4">
              Built on Precision,
              <br />
              Driven by Integrity
            </h2>
            <p className="text-body-lg text-on-surface-variant mb-10">
              We combine decades of tax law expertise with modern tools and a client-first
              philosophy. Every strategy is tailored, every detail verified, every deadline met.
            </p>

            {/* Value props */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-body-lg font-semibold text-on-surface mb-1">
                    Unwavering Integrity
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    Transparent practices, ethical standards, and honest counsel that
                    prioritizes your long-term financial health.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary-fixed flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-body-lg font-semibold text-on-surface mb-1">
                    Proactive Intelligence
                  </h3>
                  <p className="text-body-md text-on-surface-variant">
                    We don&apos;t just react to tax season — we plan year-round to
                    minimize liability and maximize opportunity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
