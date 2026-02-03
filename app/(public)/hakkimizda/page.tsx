"use client";

import AboutHero from "@/components/about/AboutHero";
import AboutStorySection from "@/components/about/AboutStorySection";
import AboutProductsSection from "@/components/about/AboutProductsSection";
import AboutTechnologySection from "@/components/about/AboutTechnologySection";

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStorySection imageUrl="/logos/hakkimizda.jpg" />
      <AboutProductsSection />
      <AboutTechnologySection image="/logos/hakkimizda2.jpg" />
    </main>
  );
}
