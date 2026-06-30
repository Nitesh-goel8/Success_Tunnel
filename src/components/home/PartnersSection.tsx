"use client";

import { partners } from "@/constants/stats";

export function PartnersSection() {
  const doubled = [...partners, ...partners];

  return (
    <section className="py-12 bg-background border-y border-border overflow-hidden">
      <div className="container-custom mb-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-text-muted">
          Trusted by industry leaders
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee hover:[animation-play-state:paused]">
          {doubled.map((partner, index) => (
            <span
              key={`${partner}-${index}`}
              className="font-heading text-lg md:text-xl font-semibold text-text-muted/30 hover:text-text-muted/60 transition-colors whitespace-nowrap mx-8 md:mx-12"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
