import Link from "next/link";

/**
 * Latest Tax Updates section — 3-column article cards with image placeholders.
 */
export function LatestUpdatesSection() {
  const articles = [
    {
      id: 1,
      category: "Tax Reform",
      title: "2026 Tax Code Changes: What Individuals Need to Know",
      description:
        "Key provisions from the Tax Cuts and Jobs Act are set to expire. Here's how the 2026 brackets, deductions, and credits may affect your filing strategy.",
    },
    {
      id: 2,
      category: "Corporate Tax",
      title: "New Pass-Through Entity Reporting Rules for 2026",
      description:
        "Updated IRS guidance on qualified business income deductions and pass-through entity elections that could impact your S-Corp or partnership.",
    },
    {
      id: 3,
      category: "Financial Planning",
      title: "Retirement Contribution Limits & Strategies for 2026",
      description:
        "Maximize your retirement savings with the newly increased 401(k), IRA, and catch-up contribution limits taking effect this year.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-background" aria-label="Latest updates">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16">
        {/* Section header */}
        <div className="mb-12">
          <p className="text-label-lg text-surface-tint uppercase tracking-wider mb-2">
            Insights
          </p>
          <h2 className="text-headline-lg text-on-surface">
            Latest Tax Updates
          </h2>
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="group bg-card border border-outline-variant rounded-lg overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="aspect-[16/10] bg-surface-container-high relative" role="img" aria-label={`Illustration for ${article.title}`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-12 h-12 text-outline-variant" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-label-md text-surface-tint uppercase tracking-wider mb-2">
                  {article.category}
                </p>
                <h3 className="text-body-lg font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-body-sm text-on-surface-variant">
                  {article.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link
            href="/about"
            className="text-label-lg text-surface-tint hover:text-primary transition-colors"
          >
            View all updates →
          </Link>
        </div>
      </div>
    </section>
  );
}
