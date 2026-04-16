const steps = [
  {
    number: "01",
    title: "Consult",
    description:
      "We begin with a deep-dive consultation to understand your vision, lifestyle, budget, and Vastu preferences. We visit the site to assess terrain, orientation, and the landscape.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our architects create detailed concept plans, 3D visualizations, and material palettes — featuring teak, laterite stone, and traditional elements tailored to your taste.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "With approved designs, our experienced team of craftsmen begins construction using locally sourced materials and time-tested Kerala building techniques.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We handle finishing touches, interior styling, and landscaping. Your dream home is delivered with a comprehensive quality walkthrough and maintenance guide.",
  },
];

export default function Process() {
  return (
    <section className="py-24 bg-ivory">
      <div className="section-divider mb-12">
        <span className="w-2 h-2 rotate-45 bg-teak mx-4" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-2xl mx-auto mb-20">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            How We Work
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-4">
            Our Process
          </h2>
          <p className="text-charcoal/75 leading-relaxed">
            A structured, transparent journey from your first consultation to
            the moment you step into your new space.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-4 gap-12 relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[2.75rem] left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-border via-teak/30 to-border" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`reveal reveal-delay-${i + 1} text-center relative group`}
            >
              <div className="w-24 h-24 rounded-full bg-ivory shadow-lg flex items-center justify-center mx-auto mb-8 relative z-10 transition-transform duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                <div className="w-20 h-20 rounded-full border border-teak/20 flex items-center justify-center">
                  <span className="font-serif text-3xl font-bold tracking-tight text-teak">
                    {step.number}
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">
                {step.title}
              </h3>
              <p className="text-charcoal/75 text-sm leading-relaxed max-w-[16rem] mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
