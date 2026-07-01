import Link from "next/link";
import type { ServiceCardProps } from "@/types";

export function ServiceCard({
  title,
  description,
  benefits,
  ctaHref,
  ctaLabel = "Get Started",
}: ServiceCardProps) {
  return (
    <article className="rounded-lg border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="text-lg font-bold text-primary">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
      <ul className="mt-4 space-y-2" aria-label={`Benefits of ${title}`}>
        {benefits.map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-2 text-sm text-foreground"
          >
            <span
              className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden="true"
            />
            {benefit}
          </li>
        ))}
      </ul>
      <Link
        href={ctaHref}
        className="mt-6 inline-flex h-9 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {ctaLabel}
      </Link>
    </article>
  );
}
