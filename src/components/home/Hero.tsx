import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconPhone, IconChevronDown } from "@/components/icons";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Text */}
          <div className="relative z-10">
            {/* Decorative accent line */}
            <div className="hero-reveal flex items-center gap-3 mb-5">
              <div className="w-8 h-[2px] bg-sage" />
              <p className="text-sage font-semibold text-[10px] md:text-xs tracking-[0.25em] uppercase">
                Kerala&apos;s Finest Architecture Studio
              </p>
            </div>

            <h1 className="hero-reveal font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[5.5rem] font-bold text-charcoal leading-[1.05] mb-6">
              Where Heritage
              <br />
              <span className="text-teak italic">Meets Design</span>
            </h1>

            <p className="hero-reveal text-charcoal/75 text-base md:text-lg leading-relaxed mb-4 max-w-md">
              We craft timeless spaces inspired by Kerala&apos;s rich architectural
              tradition — from classic Nalukettu homes to contemporary tropical
              living.
            </p>

            <p className="hero-reveal font-serif text-teak text-base md:text-lg italic mb-8">
              &ldquo;നിങ്ങളുടെ സ്വപ്ന ഭവനം, ഞങ്ങളുടെ കരവിരുത്&rdquo;
            </p>

            <div className="hero-reveal flex flex-wrap gap-4">
              <Link
                href="/portfolio"
                className="group px-6 md:px-8 py-3.5 bg-teak text-ivory text-sm font-semibold rounded hover:bg-teak-light transition-all duration-300 tracking-wide shadow-md hover:shadow-lg flex items-center gap-2"
              >
                View Our Work
                <IconArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact"
                className="group px-6 md:px-8 py-3.5 border-2 border-teak/30 text-teak text-sm font-semibold rounded hover:bg-teak hover:text-ivory hover:border-teak transition-all duration-300 tracking-wide flex items-center gap-2"
              >
                <IconPhone className="w-4 h-4" />
                Book a Consultation
              </Link>
            </div>
          </div>

          {/* Right — Image Mosaic */}
          <div className="hero-reveal relative">
            <div className="grid grid-cols-12 grid-rows-6 gap-3 h-[400px] sm:h-[500px] lg:h-[600px]">
              <div className="col-span-7 row-span-4 img-zoom rounded-lg overflow-hidden shadow-lg relative">
                <Image
                  src="/images/hero-1.png"
                  alt="Traditional Nalukettu home in Kerala"
                  fill
                  sizes="(max-width: 768px) 60vw, (max-width: 1200px) 40vw, 400px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="col-span-5 row-span-3 img-zoom rounded-lg overflow-hidden shadow-lg relative">
                <Image
                  src="/images/hero-2.png"
                  alt="Modern Kerala interior design"
                  fill
                  sizes="(max-width: 768px) 40vw, (max-width: 1200px) 25vw, 250px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="col-span-5 row-span-3 img-zoom rounded-lg overflow-hidden shadow-lg relative">
                <Image
                  src="/images/hero-3.png"
                  alt="Contemporary tropical architecture"
                  fill
                  sizes="(max-width: 768px) 40vw, (max-width: 1200px) 25vw, 250px"
                  className="object-cover"
                />
              </div>
              <div className="col-span-7 row-span-2 img-zoom rounded-lg overflow-hidden shadow-lg relative">
                <Image
                  src="/images/portfolio-1.png"
                  alt="Luxury Kerala villa"
                  fill
                  sizes="(max-width: 768px) 60vw, (max-width: 1200px) 40vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
            
            {/* Design accents */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-r-2 border-b-2 border-teak/20 -z-10" />
            <div className="absolute -top-6 -left-6 w-16 h-16 border-l-2 border-t-2 border-teak/20 -z-10" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-[10px] text-charcoal/40 tracking-[0.2em] uppercase">Scroll</span>
          <IconChevronDown className="w-5 h-5 text-teak/50" />
        </div>
      </div>
    </section>
  );
}
