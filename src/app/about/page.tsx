"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import Image from "next/image";

const team = [
  {
    name: "Arjun Krishnan",
    role: "Principal Architect",
    initials: "AK",
    color: "bg-teak",
  },
  {
    name: "Meera Sharma",
    role: "Interior Design Lead",
    initials: "MS",
    color: "bg-sage",
  },
  {
    name: "Vishnu Nambiar",
    role: "Vastu Consultant",
    initials: "VN",
    color: "bg-teak-light",
  },
  {
    name: "Anjali Thomas",
    role: "Landscape Architect",
    initials: "AT",
    color: "bg-sage",
  },
];

const values = [
  {
    title: "Rooted in Heritage",
    description:
      "Every design draws from Kerala's 3,000-year architectural tradition — the Nalukettu courtyard, the sloped tile roof, the nadumuttam that brings nature indoors.",
  },
  {
    title: "Sustainable by Nature",
    description:
      "We source locally — laterite stone from Malabar, teak from licensed plantations, clay tiles from traditional kilns. Sustainability isn't an afterthought, it's our foundation.",
  },
  {
    title: "Client First",
    description:
      "Your home reflects your life. We listen deeply, iterate thoughtfully, and deliver spaces that feel unmistakably yours — on time and within budget.",
  },
  {
    title: "Craft Over Trend",
    description:
      "We believe in timeless design over fleeting trends. Our spaces age gracefully, gaining character through patina and the passage of time.",
  },
];

export default function AboutPage() {
  useScrollReveal();

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero */}
        <div className="reveal grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
              About Vasthu Studio
            </p>
            <h1 className="font-serif text-5xl md:text-6xl font-semibold text-charcoal leading-tight mb-6">
              Designing Kerala&apos;s
              <br />
              <span className="text-teak">Future Homes</span>
            </h1>
            <p className="text-charcoal/75 text-lg leading-relaxed mb-4">
              Founded in Thrissur — Kerala&apos;s cultural capital — Vasthu Studio
              has spent over 15 years crafting spaces that honor the land&apos;s
              architectural soul while embracing contemporary living.
            </p>
            <p className="text-charcoal/75 leading-relaxed mb-6">
              Our name comes from &ldquo;Vasthu Vidya&rdquo; — the ancient Indian science
              of architecture and spatial harmony. We believe every home should
              be a sanctuary, reflecting both the timelessness of Kerala&apos;s
              building traditions and the comforts of modern life.
            </p>
            <p className="font-serif text-teak/70 text-lg italic">
              &ldquo;പാരമ്പര്യത്തിന്റെ കരുത്ത്, ആധുനികതയുടെ ഭംഗി&rdquo;
              <br />
              <span className="text-sm text-charcoal/40 not-italic">
                — The strength of tradition, the beauty of modernity
              </span>
            </p>
          </div>
          <div className="img-zoom rounded-sm overflow-hidden">
            <Image
              src="/images/hero-1.png"
              alt="Vasthu Studio heritage project"
              width={700}
              height={500}
              className="w-full h-[450px] object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="mb-24">
          <div className="reveal text-center max-w-2xl mx-auto mb-16">
            <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
              What We Stand For
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal">
              Our Philosophy
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`reveal reveal-delay-${(i % 2) + 1} p-8 bg-cream border border-border rounded-sm`}
              >
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                  {v.title}
                </h3>
                <p className="text-charcoal/75 text-sm leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div>
          <div className="reveal text-center max-w-2xl mx-auto mb-16">
            <p className="text-sage font-medium text-sm tracking-[0.2em] uppercase mb-4">
              The People
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal mb-4">
              Our Team
            </h2>
            <p className="text-charcoal/75 leading-relaxed">
              A passionate collective of architects, designers, and craftsmen
              united by a love for Kerala&apos;s architectural heritage.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((t, i) => (
              <div
                key={t.name}
                className={`reveal reveal-delay-${i + 1} text-center`}
              >
                <div
                  className={`w-24 h-24 ${t.color} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <span className="text-ivory font-serif text-2xl font-bold">
                    {t.initials}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  {t.name}
                </h3>
                <p className="text-charcoal/50 text-sm mt-1">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
