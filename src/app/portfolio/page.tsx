"use client";

import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import Image from "next/image";

const categories = [
  "All",
  "Architecture",
  "Interiors",
  "Construction",
  "Renovation",
];

const projects = [
  {
    title: "Lakeside Nalukettu",
    category: "Architecture",
    location: "Kumarakom, Kerala",
    area: "3,200 sq ft",
    year: "2023",
    image: "/images/hero-1.png",
    size: "tall",
  },
  {
    title: "Modern Teak Villa",
    category: "Architecture",
    location: "Thrissur, Kerala",
    area: "4,500 sq ft",
    year: "2024",
    image: "/images/hero-3.png",
    size: "normal",
  },
  {
    title: "Coastal Office Complex",
    category: "Construction",
    location: "Kochi, Kerala",
    area: "12,000 sq ft",
    year: "2023",
    image: "/images/portfolio-2.png",
    size: "normal",
  },
  {
    title: "Courtyard Living Room",
    category: "Interiors",
    location: "Calicut, Kerala",
    area: "800 sq ft",
    year: "2024",
    image: "/images/hero-2.png",
    size: "tall",
  },
  {
    title: "Hillside Retreat",
    category: "Construction",
    location: "Munnar, Kerala",
    area: "2,800 sq ft",
    year: "2022",
    image: "/images/portfolio-1.png",
    size: "normal",
  },
  {
    title: "Heritage Home Revival",
    category: "Renovation",
    location: "Palakkad, Kerala",
    area: "4,000 sq ft",
    year: "2023",
    image: "/images/hero-1.png",
    size: "normal",
  },
  {
    title: "Waterfront Penthouse",
    category: "Interiors",
    location: "Kochi, Kerala",
    area: "2,100 sq ft",
    year: "2024",
    image: "/images/hero-2.png",
    size: "normal",
  },
  {
    title: "Tropical Courtyard Villa",
    category: "Architecture",
    location: "Trivandrum, Kerala",
    area: "3,600 sq ft",
    year: "2024",
    image: "/images/hero-3.png",
    size: "tall",
  },
];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(true);
  const [displayedActive, setDisplayedActive] = useState("All");
  useScrollReveal();

  const handleFilter = (cat: string) => {
    if (cat === active) return;
    setVisible(false);
    setTimeout(() => {
      setActive(cat);
      setDisplayedActive(cat);
      setVisible(true);
    }, 300);
  };

  useEffect(() => {
    setDisplayedActive(active);
  }, [active]);

  const filtered =
    displayedActive === "All"
      ? projects
      : projects.filter((p) => p.category === displayedActive);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Portfolio
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-charcoal mb-6">
            Our Work Speaks
          </h1>
          <p className="text-charcoal/75 text-lg leading-relaxed">
            Explore our curated portfolio of architecture, interior, and
            construction projects across Kerala.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`px-6 py-2.5 text-sm font-medium rounded-sm transition-all duration-300 ${
                active === cat
                  ? "bg-teak text-ivory"
                  : "bg-cream text-charcoal/75 hover:text-teak border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5 transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {filtered.map((project, i) => (
            <div
              key={`${project.title}-${i}`}
              className="break-inside-avoid group img-zoom rounded-sm overflow-hidden relative cursor-pointer"
            >
              <Image
                src={project.image}
                alt={project.title}
                width={600}
                height={project.size === "tall" ? 500 : 380}
                className={`w-full object-cover ${
                  project.size === "tall" ? "h-[480px]" : "h-[340px]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                <p className="text-sage-light text-xs tracking-[0.15em] uppercase mb-1">
                  {project.category}
                </p>
                <h3 className="font-serif text-xl text-ivory font-semibold">
                  {project.title}
                </h3>
                <p className="text-ivory/60 text-sm mt-1">
                  {project.location}
                </p>
                <div className="flex gap-4 mt-3 text-xs text-ivory/50">
                  <span>{project.area}</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
