import Link from "next/link";

/**
 * Full-width CTA section with primary background.
 * Centered headline + description + button.
 */
export function CTASection() {
  return (
    <section className="py-20 md:py-28 bg-primary" aria-label="Call to action">
      <div className="max-w-[1280px] mx-auto px-6 md:px-16 text-center">
        <h2 className="text-headline-lg text-white mb-4">
          Ready to Take Control of Your Finances?
        </h2>
        <p className="text-body-lg text-white/80 max-w-2xl mx-auto mb-10">
          Schedule a free consultation to discuss your tax, accounting, or
          financial planning needs. Our team is ready to help you build a
          stronger financial future.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-4 bg-primary-fixed text-accent-foreground text-label-lg rounded-lg hover:bg-primary-fixed-dim transition-colors"
        >
          Schedule a Consultation
        </Link>
      </div>
    </section>
  );
}
