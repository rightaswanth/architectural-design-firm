import Link from "next/link";
import { IconLocation, IconMail, IconPhone, IconCheckCircle } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream/80 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-teak rounded flex items-center justify-center shadow-sm">
                <span className="text-ivory font-serif text-xl font-bold tracking-wide">V</span>
              </div>
              <span className="font-serif text-xl font-bold text-ivory tracking-wide">
                Vasthu Studio
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-cream/60">
              Crafting timeless spaces rooted in Kerala&apos;s architectural
              heritage. Where tradition meets contemporary design.
            </p>
            <div className="p-4 bg-white/5 rounded-sm border border-white/5">
              <p className="text-xs text-sage font-serif italic mb-1">
                &ldquo;വാസ്തുവിദ്യയുടെ പാരമ്പര്യം, ആധുനിക ഡിസൈൻ&rdquo;
              </p>
              <p className="text-[10px] text-cream/40">— Kerala Tradition</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-ivory mb-6 tracking-wide underline underline-offset-8 decoration-teak/30">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/process", label: "Our Process" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/60 hover:text-teak transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-teak/40 scale-0 group-hover:scale-100 transition-transform duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg text-ivory mb-6 tracking-wide underline underline-offset-8 decoration-teak/30">Services</h4>
            <ul className="space-y-3 text-sm text-cream/60">
              <li className="hover:text-teak transition-colors cursor-default">Residential Architecture</li>
              <li className="hover:text-teak transition-colors cursor-default">Interior Design</li>
              <li className="hover:text-teak transition-colors cursor-default">Vastu Consulting</li>
              <li className="hover:text-teak transition-colors cursor-default">Nalukettu Homes</li>
              <li className="hover:text-teak transition-colors cursor-default">Renovation & Restoration</li>
              <li className="hover:text-teak transition-colors cursor-default">Landscape Design</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-ivory mb-6 tracking-wide underline underline-offset-8 decoration-teak/30">Contact</h4>
            <ul className="space-y-4 text-sm text-cream/60">
              <li className="flex items-start gap-4 group">
                <IconLocation className="w-5 h-5 mt-0.5 text-teak group-hover:scale-110 transition-transform" />
                <span>Vasthu Studio, MG Road,<br />Thrissur, Kerala 680001</span>
              </li>
              <li className="flex items-center gap-4 group">
                <IconMail className="w-5 h-5 text-teak group-hover:scale-110 transition-transform" />
                <a href="mailto:hello@vasthustudio.in" className="hover:text-teak transition-colors">hello@vasthustudio.in</a>
              </li>
              <li className="flex items-center gap-4 group">
                <IconPhone className="w-5 h-5 text-teak group-hover:scale-110 transition-transform" />
                <a href="tel:+919746405636" className="hover:text-teak transition-colors">+91 97464 05636</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-cream/40">
            © 2024 Vasthu Studio. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-sm">
              <IconCheckCircle className="w-4 h-4 text-sage" />
              <span className="text-xs text-cream/60">RERA Registered</span>
            </div>
            <p className="text-[10px] text-cream/30 uppercase tracking-widest">
              RERA No: K-RERA/AGT/XXX/2024
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
