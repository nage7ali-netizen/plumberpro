import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { FeaturedPlumbers } from "@/components/sections/FeaturedPlumbers";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaPlumbers } from "@/components/sections/CtaPlumbers";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <FeaturedPlumbers />
      <HowItWorks />
      <WhyChooseUs />
      <Testimonials />
      <CtaPlumbers />
    </>
  );
}
