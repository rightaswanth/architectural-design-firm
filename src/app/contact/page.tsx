"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ContactPage() {
  useScrollReveal();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center max-w-3xl mx-auto mb-16">
          <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-charcoal mb-6">
            Let&apos;s Build Together
          </h1>
          <p className="text-charcoal/75 text-lg leading-relaxed">
            Ready to start your architectural journey? Reach out for a free
            consultation — we&apos;d love to hear about your project.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <div className="reveal lg:col-span-3">
            <div className="bg-cream border border-border rounded-sm p-6 sm:p-8 md:p-10">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-8">
                Send Us a Message
              </h2>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm text-charcoal/70 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 bg-ivory border border-border rounded-sm text-charcoal text-sm focus:outline-none focus:border-teak/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-charcoal/70 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 bg-ivory border border-border rounded-sm text-charcoal text-sm focus:outline-none focus:border-teak/50 transition-colors"
                      placeholder="+91 97464 05636"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-charcoal/70 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-ivory border border-border rounded-sm text-charcoal text-sm focus:outline-none focus:border-teak/50 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-charcoal/70 mb-2">
                    Project Type
                  </label>
                  <div className="relative">
                    <select className="w-full px-4 py-3 bg-ivory border border-border rounded-sm text-charcoal text-sm appearance-none focus:outline-none focus:border-teak/50 transition-colors">
                      <option value="">Select a service</option>
                      <option value="residential">Residential Architecture</option>
                      <option value="interior">Interior Design</option>
                      <option value="vastu">Vastu Consulting</option>
                      <option value="renovation">Renovation & Restoration</option>
                      <option value="landscape">Landscape Design</option>
                      <option value="commercial">Commercial Architecture</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-charcoal/50">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-charcoal/70 mb-2">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 bg-ivory border border-border rounded-sm text-charcoal text-sm focus:outline-none focus:border-teak/50 transition-colors resize-none"
                    placeholder="Describe your vision, budget range, preferred style, land details..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-teak text-ivory text-sm font-medium rounded-sm hover:bg-teak-light transition-colors duration-300 tracking-wide"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="reveal reveal-delay-2 lg:col-span-2 space-y-6">
            {/* Office */}
            <div className="bg-cream border border-border rounded-sm p-6">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">
                Visit Our Studio
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-sage mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <div>
                    <p className="text-sm text-charcoal">
                      Vasthu Studio,
                      <br />
                      2nd Floor, MG Road,
                      <br />
                      Near Vadakkunnathan Temple,
                      <br />
                      Thrissur, Kerala 680001
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <svg
                    className="w-5 h-5 text-sage shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <p className="text-sm text-charcoal/75">
                    Mon – Sat: 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Contact */}
            <div className="bg-cream border border-border rounded-sm p-6">
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-4">
                Direct Contact
              </h3>
              <div className="space-y-4">
                <a
                  href="mailto:hello@vasthustudio.in"
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-teak transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-sage shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  hello@vasthustudio.in
                </a>
                <a
                  href="tel:+919746405636"
                  className="flex items-center gap-3 text-sm text-charcoal hover:text-teak transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-sage shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  +91 97464 05636
                </a>
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919746405636"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 justify-center w-full py-4 bg-[#25D366] text-white text-sm font-medium rounded-sm hover:bg-[#20BD5A] transition-colors duration-300"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat on WhatsApp
            </a>

            {/* Map */}
            <div className="bg-cream border border-border rounded-sm overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.5!2d76.2144!3d10.5276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDMxJzM5LjQiTiA3NsKwMTInNTEuOCJF!5e0!3m2!1sen!2sin!4v1650000000000!5m2!1sen!2sin"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vasthu Studio Location"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
