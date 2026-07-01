import type { Metadata } from "next";
import { HeroSection } from "@/components/pages/home/HeroSection";
import { BentoServicesSection } from "@/components/pages/home/BentoServicesSection";
import { WhyChooseUsSection } from "@/components/pages/home/WhyChooseUsSection";
import { LatestUpdatesSection } from "@/components/pages/home/LatestUpdatesSection";
import { CTASection } from "@/components/pages/home/CTASection";
import { generatePageMetadata, generateLocalBusinessSchema, PAGE_SEO } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata(PAGE_SEO.home);

export default function Home() {
  const jsonLd = generateLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <BentoServicesSection />
      <WhyChooseUsSection />
      <LatestUpdatesSection />
      <CTASection />
    </>
  );
}
