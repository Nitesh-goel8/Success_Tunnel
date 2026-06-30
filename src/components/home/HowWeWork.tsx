"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { howWeWork } from "@/constants/stats";

export function HowWeWork() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />
      <div className="container-custom relative">
        <SectionHeading
          badge="Our Process"
          title="Your Journey to Success"
          subtitle="Five simple steps from first call to lasting results."
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical line on mobile, horizontal on desktop */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px md:w-auto md:h-px md:top-8 md:left-[10%] md:right-[10%] bg-gradient-to-b md:bg-gradient-to-r from-secondary/0 via-secondary/30 to-accent/0" />

          <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-5 md:gap-4">
            {howWeWork.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex md:flex-col md:items-center md:text-center gap-5 md:gap-0 pl-20 md:pl-0"
              >
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 md:top-0 w-8 h-8 md:w-16 md:h-16 rounded-2xl gradient-accent flex items-center justify-center shadow-lg shadow-secondary/25 z-10 ring-4 ring-white">
                  <span className="font-heading text-sm md:text-lg font-bold text-white">{step.step}</span>
                </div>
                <div className="md:mt-24 rounded-2xl border border-border bg-card p-5 md:p-6 card-hover w-full">
                  <h3 className="font-heading text-base md:text-lg font-semibold text-primary mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
