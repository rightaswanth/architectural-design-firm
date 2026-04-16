"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

import { IconChat } from "@/components/icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || mobileOpen ? "bg-ivory shadow-md" : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-11 md:h-11 bg-teak rounded flex items-center justify-center shadow-sm">
              <span className="text-ivory font-serif text-lg md:text-xl font-bold tracking-wide">V</span>
            </div>
            <div>
              <span className="font-serif text-lg md:text-xl font-bold text-charcoal tracking-wide">
                Vasthu Studio
              </span>
              <span className="block text-[8px] md:text-[10px] text-warm-gray tracking-[0.25em] uppercase font-medium">
                Architecture & Design
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-link text-[13px] text-charcoal/75 hover:text-teak transition-colors duration-300 tracking-wide font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center gap-2 px-7 py-2.5 bg-teak text-ivory text-[13px] font-semibold rounded hover:bg-teak-light transition-all duration-300 tracking-wide shadow-sm hover:shadow-md"
          >
            <IconChat className="w-4 h-4" />
            Get a Quote
          </Link>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2 z-50"
            aria-label="Toggle menu"
          >
            <span
              className={`w-6 h-0.5 bg-charcoal transition-all duration-300 ${
                mobileOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-charcoal transition-all duration-300 ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`w-6 h-0.5 bg-charcoal transition-all duration-300 ${
                mobileOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-charcoal/20 backdrop-blur-sm transition-opacity duration-500 ${
          mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-y-0 right-0 w-[80%] max-w-sm z-50 bg-ivory shadow-2xl transition-transform duration-500 ease-in-out transform ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full pt-24 px-8 pb-12">
          <ul className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-2xl font-serif text-charcoal hover:text-teak transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-4 bg-teak text-ivory font-semibold rounded shadow-md"
            >
              <IconChat className="w-5 h-5" />
              Get a Quote
            </Link>
            <p className="mt-8 text-center text-xs text-charcoal/40 font-serif italic">
              &ldquo;നിങ്ങളുടെ സ്വപ്ന ഭവനം, ഞങ്ങളുടെ കരവിരുത്&rdquo;
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
