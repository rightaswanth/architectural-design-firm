"use client";

import { useCountUp } from "@/hooks/useCountUp";
import { IconProjects, IconExperience, IconAwards, IconSatisfaction } from "@/components/icons";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  icon: React.ReactNode;
}

const stats: StatItemProps[] = [
  { 
    value: 250, 
    suffix: "+", 
    label: "Projects Completed",
    icon: <IconProjects className="w-6 h-6 mb-3 text-teak" />
  },
  { 
    value: 15, 
    suffix: "+", 
    label: "Years Experience",
    icon: <IconExperience className="w-6 h-6 mb-3 text-teak" />
  },
  { 
    value: 12, 
    suffix: "", 
    label: "Design Awards",
    icon: <IconAwards className="w-6 h-6 mb-3 text-teak" />
  },
  { 
    value: 98, 
    suffix: "%", 
    label: "Client Satisfaction",
    icon: <IconSatisfaction className="w-6 h-6 mb-3 text-teak" />
  },
];

function StatItem({ value, suffix, label, icon }: StatItemProps) {
  const { count, ref } = useCountUp(value);

  return (
    <div ref={ref} className="text-center flex flex-col items-center p-4">
      {icon}
      <p className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-charcoal">
        {count}
        <span className="text-teak ml-1">{suffix}</span>
      </p>
      <p className="mt-3 text-[10px] md:text-sm text-charcoal/75 tracking-wider uppercase font-medium">{label}</p>
    </div>
  );
}

export default function StatsBar() {
  return (
    <section className="py-20 bg-cream">
      <div className="section-divider mb-12">
        <span className="w-2 h-2 rotate-45 bg-teak mx-4" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 md:divide-x divide-border">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </div>
      </div>
      <div className="section-divider mt-16">
        <span className="w-2 h-2 rotate-45 bg-teak mx-4" />
      </div>
    </section>
  );
}
