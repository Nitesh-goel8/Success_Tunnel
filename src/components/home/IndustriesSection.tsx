"use client";

import { motion } from "framer-motion";
import {
  Cpu, Landmark, BookOpen, Building, Heart, Factory, ShoppingBag, Hotel,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { industries } from "@/constants/stats";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu, Landmark, BookOpen, Building, Heart, Factory, ShoppingBag, Hotel,
};

export function IndustriesSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 bg-primary/90" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Industries"
          title="Deep Sector Expertise"
          subtitle="Specialized knowledge across eight key industries."
          light
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {industries.map((industry, index) => {
            const Icon = iconMap[industry.icon] || Building;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group relative rounded-2xl bg-white/[0.06] border border-white/10 p-5 md:p-6 backdrop-blur-sm hover:bg-white/10 hover:border-accent/30 transition-all duration-300 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading font-semibold text-white text-sm md:text-base mb-1.5">
                  {industry.name}
                </h3>
                <p className="text-xs text-white/45 leading-relaxed hidden md:block group-hover:text-white/60 transition-colors">
                  {industry.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
