'use client'

import { useState } from "react";
import { Hero } from "@/components/hero";
import { FloatingCarousel } from "@/components/floating-carousel";
import { GovernanceGap } from "@/components/governance-gap";
import ServicesSection from "@/components/services-section";
import ComplianceSection from "@/components/compliance-section";
import IntelligenceHub from "@/components/intelligence-hub";
import IndustriesSection from "@/components/industries-section";
import FreeResourcesSlider from "@/components/free-resources-slider";
import BookingSection from "@/components/booking-section";
import GovernedCTA from "@/components/governed-cta";
import ThreeHero from "@/components/three-hero";
import Preloader from "@/components/preloader";
import { Leva } from "leva";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <>
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}
      <Hero />
      <FloatingCarousel />
      <GovernanceGap />
      <ThreeHero />
      <ServicesSection />
      <ComplianceSection />
      <IntelligenceHub />
      <IndustriesSection />
      <FreeResourcesSlider />
      <BookingSection />
      <GovernedCTA />
      <Leva hidden />
    </>
  );
}
