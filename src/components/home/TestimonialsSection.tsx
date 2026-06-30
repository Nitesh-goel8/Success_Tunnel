"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { testimonials } from "@/constants/testimonials";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

      <div className="container-custom relative">
        <SectionHeading
          badge="Testimonials"
          title="Loved by 15,000+ Clients"
          subtitle="Don't take our word for it — hear from the people we've helped succeed."
        />

        <div className="grid lg:grid-cols-5 gap-8 items-center">
          {/* Featured testimonial */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative rounded-3xl border border-border bg-gradient-to-br from-card to-background p-8 md:p-10 card-shadow-lg"
              >
                <Quote className="absolute top-8 right-8 h-16 w-16 text-secondary/8" />
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: current.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-primary leading-relaxed font-medium mb-8 relative z-10">
                  &ldquo;{current.content}&rdquo;
                </p>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-secondary/20">
                      <Image src={current.image} alt={current.name} fill className="object-cover" sizes="56px" />
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-primary">{current.name}</div>
                      <div className="text-sm text-text-muted">{current.role}, {current.company}</div>
                    </div>
                  </div>
                  <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-secondary/10 text-secondary">
                    {current.service}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === active ? "w-8 bg-secondary" : "w-2 bg-border hover:bg-secondary/40"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={prev}
                  className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-secondary/10 hover:border-secondary/30 transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5 text-primary" />
                </button>
                <button
                  onClick={next}
                  className="w-10 h-10 rounded-xl border border-border flex items-center justify-center hover:bg-secondary/10 hover:border-secondary/30 transition-colors"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5 text-primary" />
                </button>
              </div>
            </div>
          </div>

          {/* Side cards */}
          <div className="lg:col-span-2 space-y-3">
            {testimonials.slice(0, 4).map((t, i) => (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`w-full text-left rounded-2xl border p-4 transition-all duration-300 ${
                  active === i
                    ? "border-secondary/40 bg-secondary/5 shadow-md shadow-secondary/10"
                    : "border-border bg-card hover:border-secondary/20 hover:bg-secondary/[0.02]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0">
                    <Image src={t.image} alt={t.name} fill className="object-cover" sizes="40px" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-heading font-semibold text-sm text-primary truncate">{t.name}</div>
                    <div className="text-xs text-text-muted truncate">{t.service}</div>
                  </div>
                  <div className="ml-auto flex gap-0.5 shrink-0">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="h-3 w-3 fill-warning text-warning" />
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
