import { CtaBand } from "@/components/common/CtaBand";
import { Seo } from "@/components/common/Seo";
import {
  HeroSection,
  IndustriesSection,
  IntroSection,
  ServicesSection,
  SolutionsSection,
  TechSection,
  WhySection,
} from "@/components/sections/HomeSections";
import { site } from "@/config/site";

export function HomePage() {
  return (
    <>
      <Seo
        title={`${site.name} | AI, Automation and Enterprise Software`}
        description="Lognira IT Solutions designs AI, intelligent automation, enterprise software and cloud solutions that simplify operations and accelerate digital transformation."
        path="/"
      />
      <HeroSection />
      <IntroSection />
      <ServicesSection />
      <IndustriesSection />
      <SolutionsSection />
      <WhySection />
      <TechSection />
      <CtaBand />
    </>
  );
}
