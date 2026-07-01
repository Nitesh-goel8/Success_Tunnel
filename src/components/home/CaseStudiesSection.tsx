"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { caseStudies } from "@/constants/testimonials";
import { cn } from "@/lib/utils";

export function CaseStudiesSection() {
  return (
    <section className="py-24 md:py-32 bg-white relative">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            badge="The Ledger"
            title="Results defined by precision."
            subtitle="Explore our portfolio of successful strategic interventions and wealth outcomes."
            centered={false}
            className="mb-0"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-3.5 bg-primary text-white rounded-full font-bold text-sm tracking-tight hover:bg-primary/90 transition-all hover:scale-105"
          >
            Initiate Your Strategy <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
          {caseStudies.slice(0, 4).map((study, index) => {
            const isWide = index === 0;

            return (
              <motion.article
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative rounded-[2.5rem] bg-[#F9FAFB] overflow-hidden border border-border/40 transition-all duration-700 hover:shadow-2xl hover:border-accent/30",
                  isWide ? "lg:col-span-2" : "lg:col-span-1"
                )}
              >
                <div className={cn(
                  "flex flex-col lg:flex-row h-full",
                  !isWide && "lg:flex-col"
                )}>
                  {/* Image side */}
                  <div className={cn(
                    "relative overflow-hidden",
                    isWide ? "lg:w-1/2 min-h-[350px]" : "w-full h-72"
                  )}>
                    <Image
                      src={study.image}
                      alt={study.title}
                      fill
                      className="object-cover transition-transform duration-1000 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply transition-opacity group-hover:opacity-0" />
                  </div>

                  {/* Content side */}
                  <div className={cn(
                    "p-10 md:p-12 flex flex-col justify-center",
                    isWide ? "lg:w-1/2" : "w-full"
                  )}>
                    {/* Badge */}
                    <div className="flex items-center gap-2 mb-6">
                       <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                          <TrendingUp className="h-4 w-4 text-accent" />
                       </div>
                       <span className="text-[10px] font-extrabold uppercase tracking-widest text-accent">
                          {study.result}
                       </span>
                    </div>

                    <span className="text-xs font-bold text-text-muted/60 uppercase tracking-widest mb-3">
                      {study.category}
                    </span>
                    <h3 className={cn(
                      "font-heading font-extrabold text-primary leading-tight mb-4",
                      isWide ? "text-3xl md:text-4xl" : "text-2xl"
                    )}>
                      {study.title}
                    </h3>
                    <p className="text-text-muted leading-relaxed font-medium text-base mb-8">
                      {study.description}
                    </p>

                    <Link 
                      href={`/services/${study.category.toLowerCase().replace(/ /g, "-")}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary group-hover:text-accent transition-colors"
                    >
                      Examine Architecture <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Hover Decorative Line */}
                <div className="absolute bottom-0 left-0 h-1.5 w-0 bg-accent transition-all duration-700 group-hover:w-full" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
