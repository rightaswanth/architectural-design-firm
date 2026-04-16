"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const categories = ["All", "Architecture", "Interiors", "Construction", "Renovation"];

const projects = [
  {
    title: "Lakeside Nalukettu",
    category: "Architecture",
    location: "Kumarakom, Kerala",
    image: "/images/hero-1.png",
    size: "tall",
  },
  {
    title: "Modern Teak Villa",
    category: "Architecture",
    location: "Thrissur, Kerala",
    image: "/images/hero-3.png",
    size: "normal",
  },
  {
    title: "Coastal Office Complex",
    category: "Construction",
    location: "Kochi, Kerala",
    image: "/images/portfolio-2.png",
    size: "normal",
  },
  {
    title: "Courtyard Living Room",
    category: "Interiors",
    location: "Calicut, Kerala",
    image: "/images/hero-2.png",
    size: "tall",
  },
  {
    title: "Hillside Retreat",
    category: "Construction",
    location: "Munnar, Kerala",
    image: "/images/portfolio-1.png",
    size: "normal",
  },
  {
    title: "Heritage Restoration",
    category: "Renovation",
    location: "Palakkad, Kerala",
    image: "/images/hero-1.png",
    size: "normal",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const [visible, setVisible] = useState(true);
  const [displayedActive, setDisplayedActive] = useState("All");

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
    <section className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-2xl mx-auto mb-12">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Our Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-4">
            Selected Projects
          </h2>
          <p className="text-charcoal/60 leading-relaxed">
            A curated collection of our finest architecture, interior, and
            construction projects across Kerala.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="reveal flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`pb-2 px-2 text-sm font-medium tracking-wide uppercase transition-all duration-300 border-b-2 ${
                active === cat
                  ? "border-teak text-teak"
                  : "border-transparent text-charcoal/50 hover:text-charcoal/75"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div
          className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 transition-opacity duration-300"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {filtered.map((project, i) => (
            <div
              key={`${project.title}-${i}`}
              className="break-inside-avoid group img-zoom rounded-sm overflow-hidden relative portfolio-cursor shadow-md hover:shadow-xl transition-shadow duration-500"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`!relative object-cover ${
                  project.size === "tall" ? "h-[420px]" : "h-[320px]"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">

                <p className="text-sage-light text-xs tracking-[0.15em] uppercase mb-1">
                  {project.category}
                </p>
                <h3 className="font-serif text-xl text-ivory font-semibold">
                  {project.title}
                </h3>
                <p className="text-ivory/60 text-sm mt-1">{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
