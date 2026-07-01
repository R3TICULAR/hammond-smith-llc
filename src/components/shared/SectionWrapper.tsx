import type { SectionWrapperProps } from "@/types";

export function SectionWrapper({ children, id, className }: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 max-w-4xl mx-auto px-4${className ? ` ${className}` : ""}`}
    >
      {children}
    </section>
  );
}
