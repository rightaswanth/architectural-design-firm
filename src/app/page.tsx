"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Testimonials from "@/components/home/Testimonials";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  useScrollReveal();

  return (
    <>
      <Hero />
      <StatsBar />
      <Services />
      <Portfolio />
      <Process />
      <Testimonials />
      <CTA />
    </>
  );
}
