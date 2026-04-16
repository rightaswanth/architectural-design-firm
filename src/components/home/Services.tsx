import { IconProjects, IconGrid, IconMap, IconArrowRight } from "@/components/icons";

interface ServiceItem {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const services: ServiceItem[] = [
  {
    number: "01",
    icon: <IconProjects className="w-7 h-7" />,
    title: "Architecture",
    description:
      "From traditional Nalukettu courtyard homes to sleek contemporary villas — we design structures rooted in Kerala's heritage with modern sensibilities. Every plan respects Vastu principles and the tropical climate.",
  },
  {
    number: "02",
    icon: <IconGrid className="w-7 h-7" />,
    title: "Interior Design",
    description:
      "Rich teak wood finishes, handcrafted brass accents, and handloom textiles — we curate interiors that celebrate Kerala's artisan craftsmanship while embracing minimalist modern aesthetics.",
  },
  {
    number: "03",
    icon: <IconMap className="w-7 h-7" />,
    title: "Vastu Consulting",
    description:
      "Harmonize your space with ancient Vastu Shastra wisdom, adapted for modern living. We integrate traditional spatial science with laterite stone, teak frameworks, and courtyard layouts native to Kerala.",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-2xl mx-auto mb-16">
          <p className="text-sage font-medium text-xs tracking-[0.2em] uppercase mb-4">
            What We Do
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-4">
            Crafting Spaces with Purpose
          </h2>
          <p className="text-charcoal/75 leading-relaxed">
            Three pillars of expertise that transform your vision into
            architectural reality, deeply rooted in Kerala&apos;s building traditions.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`reveal reveal-delay-${i + 1} relative group p-8 md:p-10 bg-cream border-l-4 border-l-transparent hover:border-l-teak rounded-sm overflow-hidden transition-all duration-500 hover:shadow-xl`}
            >
              <div className="absolute -top-4 -right-4 font-serif text-[8rem] leading-none text-border opacity-30 select-none pointer-events-none transition-transform group-hover:scale-110 duration-500">
                {service.number}
              </div>
              <div className="relative z-10">
                <div className="w-14 h-14 bg-ivory shadow-sm rounded-sm flex items-center justify-center text-teak mb-8 group-hover:bg-teak group-hover:text-ivory transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-4">
                  {service.title}
                </h3>
                <p className="text-charcoal/75 text-sm leading-relaxed mb-8">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-teak text-sm font-semibold opacity-0 -translate-x-4 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                  <span>Learn more</span>
                  <IconArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
