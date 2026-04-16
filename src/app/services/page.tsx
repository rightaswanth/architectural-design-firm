"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Residential Architecture",
    subtitle: "Homes that tell your story",
    description:
      "We design homes ranging from traditional Nalukettu courtyard residences to sleek contemporary villas. Every project begins with deep site analysis, Vastu consultation, and your family's unique lifestyle needs.",
    features: [
      "Nalukettu & traditional Kerala homes",
      "Contemporary tropical villas",
      "Vastu-compliant floor plans",
      "Climate-responsive design",
      "Sustainable material sourcing",
    ],
    image: "/images/hero-1.png",
  },
  {
    title: "Interior Design",
    subtitle: "Curated spaces, crafted details",
    description:
      "Our interior team curates spaces using rich teak wood, handmade brass fixtures, handloom textiles, and artisan tiles. We balance Kerala's warmth with contemporary minimalism for timeless interiors.",
    features: [
      "Custom teak wood furniture",
      "Traditional brass & copper accents",
      "Handloom textile curation",
      "Kitchen & bathroom design",
      "Lighting design & automation",
    ],
    image: "/images/hero-2.png",
  },
  {
    title: "Vastu Consulting",
    subtitle: "Harmonize your space",
    description:
      "Integrate ancient Vastu Shastra principles with modern architecture. We provide comprehensive Vastu analysis for new builds and existing properties, ensuring spatial harmony and positive energy flow.",
    features: [
      "New build Vastu planning",
      "Existing property audits",
      "Directional & elemental balance",
      "Courtyard & entrance optimization",
      "Remedial Vastu solutions",
    ],
    image: "/images/hero-3.png",
  },
  {
    title: "Renovation & Restoration",
    subtitle: "Breathe new life into heritage",
    description:
      "Specializing in restoring ancestral Kerala homes — preserving original teak woodwork, laterite walls, and tile roofing while integrating modern amenities, plumbing, and electrical systems seamlessly.",
    features: [
      "Heritage home restoration",
      "Structural reinforcement",
      "Modern amenity integration",
      "Wood & stonework preservation",
      "Adaptive reuse projects",
    ],
    image: "/images/portfolio-1.png",
  },
  {
    title: "Landscape Design",
    subtitle: "Where architecture meets nature",
    description:
      "Create lush tropical gardens, courtyards, and outdoor living spaces that complement your architecture. We use native Kerala plants, water features, and laterite pathways for authentic garden design.",
    features: [
      "Tropical garden planning",
      "Courtyard & nadumuttam design",
      "Water features & ponds",
      "Outdoor living & pergolas",
      "Native plant curation",
    ],
    image: "/images/portfolio-2.png",
  },
];

export default function ServicesPage() {
  useScrollReveal();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-20">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Our Services
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-charcoal mb-6">
            What We Create
          </h1>
          <p className="text-charcoal/75 text-lg leading-relaxed">
            From concept to completion, we offer a full spectrum of
            architectural and design services rooted in Kerala&apos;s rich
            building traditions.
          </p>
        </div>

        {/* Services */}
        <div className="space-y-24">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "lg:direction-rtl" : ""
              }`}
            >
              <div className={`${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-3">
                  {service.subtitle}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold text-charcoal mb-4">
                  {service.title}
                </h2>
                <p className="text-charcoal/75 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-sm text-charcoal/70"
                    >
                      <svg
                        className="w-4 h-4 text-sage shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-teak font-medium text-sm hover:gap-3 transition-all duration-300"
                >
                  Discuss This Service
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
              </div>
              <div
                className={`img-zoom rounded-sm overflow-hidden ${
                  i % 2 === 1 ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  width={700}
                  height={500}
                  className="w-full h-[400px] object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
