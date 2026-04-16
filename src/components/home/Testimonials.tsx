const testimonials = [
  {
    name: "Rajesh Menon",
    initials: "RM",
    project: "Nalukettu Residence, Thrissur",
    text: "Vasthu Studio brought our dream of a traditional Nalukettu home to life. The attention to Vastu principles, the teak craftsmanship, and the courtyard design exceeded our expectations. Truly a team that understands Kerala's soul.",
    color: "bg-teak",
  },
  {
    name: "Priya Nair",
    initials: "PN",
    project: "Modern Villa, Kochi",
    text: "Working with Vasthu Studio was a seamless experience. They blended contemporary design with Kerala's tropical aesthetics beautifully. The laterite stone facade and teak interiors give our home such warmth.",
    color: "bg-sage",
  },
  {
    name: "Dr. Suresh Kumar",
    initials: "SK",
    project: "Clinic & Residence, Calicut",
    text: "From the initial consultation to delivery, the process was transparent and professional. They designed a combined clinic-residence that's both functional and stunning. Highly recommended.",
    color: "bg-teak-light",
  },
  {
    name: "Lakshmi Devi",
    initials: "LD",
    project: "Heritage Restoration, Palakkad",
    text: "They restored our ancestral home with incredible respect for its history. The original woodwork was preserved while modern amenities were seamlessly integrated. A masterful balance of old and new.",
    color: "bg-sage",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-2xl mx-auto mb-20">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Client Stories
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-4">
            Trusted by Families
          </h2>
          <p className="text-charcoal/75 leading-relaxed">
            Hear from homeowners across Kerala who trusted us with their most
            important investment — their home.
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`reveal reveal-delay-${(i % 2) + 1} relative group p-6 md:p-10 bg-ivory border border-transparent hover:border-border rounded-sm shadow-sm overflow-hidden border-l-4 hover:border-l-teak transition-all duration-500`}
            >
              <div className="quote-mark pointer-events-none select-none">
                &rdquo;
              </div>
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 md:w-14 md:h-14 ${t.color} rounded-full flex items-center justify-center shadow-md shrink-0`}
                    >
                      <span className="text-ivory font-serif text-lg md:text-xl font-bold tracking-wider">
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <p className="font-serif text-lg md:text-xl font-bold text-charcoal leading-tight">
                        {t.name}
                      </p>
                      <p className="text-[10px] text-charcoal/60 tracking-wide uppercase font-medium mt-1">{t.project}</p>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-teak/80">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <p className="text-charcoal/75 text-sm md:text-[15px] leading-relaxed italic border-l-2 border-teak/20 pl-4">
                  {t.text}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
      <div className="section-divider mt-20">
        <span className="w-2 h-2 rotate-45 bg-teak mx-4" />
      </div>
    </section>
  );
}
