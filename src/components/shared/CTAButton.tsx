import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CTAButtonProps } from "@/types";

export function CTAButton({
  href,
  variant = "default",
  size = "default",
  external = false,
  children,
}: CTAButtonProps) {
  const className = cn(buttonVariants({ variant, size }));

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
