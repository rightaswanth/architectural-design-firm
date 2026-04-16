"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Discovery & Consultation",
    duration: "Week 1–2",
    description:
      "We begin by understanding your vision, lifestyle, and aspirations. Through detailed conversations and site visits, we assess terrain, orientation, Vastu alignment, and local building regulations.",
    details: [
      "In-depth lifestyle & needs assessment",
      "Site visit & terrain analysis",
      "Vastu direction & energy mapping",
      "Budget framework discussion",
      "Reference collection & mood boarding",
    ],
  },
  {
    number: "02",
    title: "Design Development",
    duration: "Week 3–8",
    description:
      "Our architects translate your vision into detailed floor plans, elevations, and 3D visualizations. We select materials — teak, laterite, artisan tiles — and iterate until the design is perfect.",
    details: [
      "Conceptual floor plan & zoning",
      "3D visualizations & walkthroughs",
      "Material & finish palette selection",
      "Structural engineering coordination",
      "Vastu optimization & validation",
    ],
  },
  {
    number: "03",
    title: "Construction",
    duration: "Month 3–12",
    description:
      "With approved designs, our vetted contractors and master craftsmen begin construction. We manage every detail — from foundation to roof — with weekly progress updates and strict quality control.",
    details: [
      "Contractor selection & onboarding",
      "Foundation & structural work",
      "MEP (Mechanical, Electrical, Plumbing)",
      "Weekly progress reports & site visits",
      "Quality inspections at every stage",
    ],
  },
  {
    number: "04",
    title: "Finishing & Delivery",
    duration: "Month 12–14",
    description:
      "The final phase includes interior finishing, custom furniture installation, landscaping, and a comprehensive handover with warranty documentation and maintenance guidelines.",
    details: [
      "Interior finishing & custom furniture",
      "Landscape & outdoor spaces",
      "Final quality walkthrough",
      "Documentation & warranty handover",
      "Post-handover support & maintenance",
    ],
  },
];

export default function ProcessPage() {
  useScrollReveal();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-20">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Our Process
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-charcoal mb-6">
            From Vision to Reality
          </h1>
          <p className="text-charcoal/75 text-lg leading-relaxed">
            A transparent, structured journey through every stage of your
            project — designed to keep you informed and confident at every
            step.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

          <div className="space-y-16">
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`reveal grid lg:grid-cols-2 gap-8 lg:gap-16 items-start relative`}
              >
                {/* Center dot */}
                <div className="hidden lg:block absolute left-1/2 top-6 w-4 h-4 bg-teak rounded-full -translate-x-1/2 border-4 border-ivory z-10" />

                <div
                  className={`${
                    i % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:order-2 lg:pl-16"
                  }`}
                >
                  <span className="inline-block text-sage text-xs tracking-[0.2em] uppercase mb-2">
                    {step.duration}
                  </span>
                  <div className="flex items-baseline gap-4 mb-4 justify-start lg:justify-end">
                    {i % 2 !== 0 && (
                      <span className="font-serif text-6xl font-bold text-teak/15">
                        {step.number}
                      </span>
                    )}
                    <h2 className="font-serif text-3xl font-semibold text-charcoal">
                      {step.title}
                    </h2>
                    {i % 2 === 0 && (
                      <span className="font-serif text-6xl font-bold text-teak/15">
                        {step.number}
                      </span>
                    )}
                  </div>
                  <p className="text-charcoal/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div
                  className={`${
                    i % 2 === 0 ? "lg:pl-16" : "lg:order-1 lg:pr-16"
                  }`}
                >
                  <div className="bg-cream border border-border rounded-sm p-6">
                    <h4 className="font-serif text-lg font-semibold text-charcoal mb-4">
                      Key Activities
                    </h4>
                    <ul className="space-y-3">
                      {step.details.map((d) => (
                        <li
                          key={d}
                          className="flex items-start gap-3 text-sm text-charcoal/75"
                        >
                          <svg
                            className="w-4 h-4 text-sage mt-0.5 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="reveal text-center mt-20">
          <Link
            href="/contact"
            className="px-10 py-4 bg-teak text-ivory text-sm font-medium rounded-sm hover:bg-teak-light transition-colors duration-300 tracking-wide"
          >
            Start Your Project
          </Link>
        </div>
      </div>
    </div>
  );
}
