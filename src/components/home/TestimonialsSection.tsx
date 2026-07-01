"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Quote } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { testimonials } from "@/constants/testimonials";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  return (
    <section className="py-24 md:py-32 bg-primary relative overflow-hidden">
      {/* Decorative Branding */}
      <div className="absolute top-0 right-0 p-20 opacity-[0.02] pointer-events-none">
        <h2 className="text-[15rem] font-bold font-heading leading-none text-white">TRUST</h2>
      </div>

      <div className="container-custom relative z-10">
        <SectionHeading
          badge="Global Endorsements"
          title="Verified Outcomes. Unrivaled Trust."
          subtitle="Join 15,000+ high-net-worth individuals and enterprises who have successfully navigated their tunnel to growth."
          light
          centered={false}
          className="max-w-3xl"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={cn(
                "group relative p-8 rounded-[2.5rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-accent/30 transition-all duration-500",
                index === 1 && "md:translate-y-8" // Adding some visual rhythm
              )}
            >
              <Quote className="absolute top-8 right-8 h-8 w-8 text-white/5 group-hover:text-accent/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-white/80 leading-relaxed text-sm md:text-base font-medium mb-10 italic">
                &ldquo;{t.content}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="relative w-12 h-12 rounded-2xl overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                  <Image src={t.image} alt={t.name} fill className="object-cover" sizes="48px" />
                </div>
                <div>
                  <div className="font-heading font-bold text-white text-sm">{t.name}</div>
                  <div className="text-[10px] text-white/40 font-extrabold uppercase tracking-widest">
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 right-8">
                <span className="text-[9px] font-extrabold uppercase tracking-[.2em] text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                  {t.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Stats Footer inside Testimonials */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-24 pt-12 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
           <div>
              <p className="text-3xl font-heading font-extrabold text-white mb-1">98%</p>
              <p className="text-[9px] text-white/40 font-extrabold uppercase tracking-widest">Success Rate</p>
           </div>
           <div>
              <p className="text-3xl font-heading font-extrabold text-white mb-1">12+</p>
              <p className="text-[9px] text-white/40 font-extrabold uppercase tracking-widest">Global Hubs</p>
           </div>
           <div>
              <p className="text-3xl font-heading font-extrabold text-white mb-1">$450M</p>
              <p className="text-[9px] text-white/40 font-extrabold uppercase tracking-widest">Client Gains</p>
           </div>
           <div>
              <p className="text-3xl font-heading font-extrabold text-white mb-1">15k+</p>
              <p className="text-[9px] text-white/40 font-extrabold uppercase tracking-widest">Direct Clients</p>
           </div>
        </motion.div>
      </div>
    </section>
  );
}
