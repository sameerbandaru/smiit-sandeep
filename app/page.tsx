'use client'

import { Hero } from "@/components/hero";
import { FloatingCarousel } from "@/components/floating-carousel";
import { GovernanceGap } from "@/components/governance-gap";
import ServicesSection from "@/components/services-section";
import ComplianceSection from "@/components/compliance-section";
import IntelligenceHub from "@/components/intelligence-hub";
import IndustriesSection from "@/components/industries-section";
import FreeResourcesSlider from "@/components/free-resources-slider";
import { Leva } from "leva";

export default function Home() {
  return (
    <>
      <Hero />
      <FloatingCarousel />
      <GovernanceGap />
      <ServicesSection />
      <ComplianceSection />
      <IntelligenceHub />
      <IndustriesSection />
      <FreeResourcesSlider />
      <Leva hidden />
    </>
  );
}
