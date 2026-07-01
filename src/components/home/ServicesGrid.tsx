"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Briefcase, TrendingUp, GraduationCap, LineChart,
  Building2, Store, Home, ArrowRight, CheckCircle2
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { services } from "@/constants/services";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase, TrendingUp, GraduationCap, LineChart, Building2, Store, Home,
};

export function ServicesGrid() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background Accents */}
      <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-accent/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Core Specializations"
          title="Navigating Complexity with Precision."
          subtitle="Our multifaceted advisory model is designed to protect your assets and accelerate your growth trajectory."
          centered={false}
          className="max-w-3xl"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Briefcase;
            const isFeatured = index === 0 || index === 1; // Arbitrarily feature first two for layout rhythm

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={`/services/${service.slug}`} className="group block h-full">
                  <div className={cn(
                    "relative h-full p-8 md:p-10 rounded-[2rem] bg-white border border-border/60 transition-all duration-500",
                    "group-hover:shadow-[0_20px_50px_rgba(3,7,18,0.08)] group-hover:border-accent/30 group-hover:-translate-y-2",
                    isFeatured && "md:col-span-1"
                  )}>
                    {/* Icon & Label */}
                    <div className="flex items-start justify-between mb-8">
                       <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-all duration-500">
                          <Icon className="h-7 w-7" />
                       </div>
                       <div className="text-[10px] font-extrabold uppercase tracking-widest text-text-muted/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                          Elite Advisory
                       </div>
                    </div>

                    {/* Content */}
                    <h3 className="font-heading text-2xl font-bold text-primary mb-4 tracking-tight group-hover:text-secondary transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed text-sm md:text-base mb-8 line-clamp-3">
                      {service.shortDescription}
                    </p>

                    {/* Features Preview */}
                    <div className="space-y-3 mb-10">
                      {service.benefits.slice(0, 3).map((benefit, i) => (
                        <div key={i} className="flex items-center gap-3 text-xs font-semibold text-primary/80">
                          <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Action */}
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent transition-colors">
                      View Service Architecture <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>

                    {/* Decorative Corner Accent */}
                    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="w-8 h-8 border-t-2 border-r-2 border-accent/20 rounded-tr-xl" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 text-center"
        >
           <p className="text-text-muted text-sm font-medium mb-6">Looking for a bespoke advisory structure?</p>
           <Link 
            href="/contact" 
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-full font-bold text-sm hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 hover:scale-105 active:scale-95"
           >
              Configure Your Strategy <ArrowRight className="h-4 w-4" />
           </Link>
        </motion.div>
      </div>
    </section>
  );
}
