"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { caseStudies } from "@/constants/testimonials";

export function CaseStudiesSection() {
  return (
    <section className="section-padding bg-background relative">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <SectionHeading
            badge="Case Studies"
            title="Results That Speak"
            subtitle="Real outcomes from real engagements."
            centered={false}
            className="mb-0"
          />
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:gap-3 transition-all shrink-0"
          >
            Start your success story <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-12 gap-5">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative rounded-3xl overflow-hidden card-shadow-lg card-hover ${
                index === 0 ? "md:col-span-7 md:row-span-2" : "md:col-span-5"
              }`}
            >
              <div className={`relative overflow-hidden ${index === 0 ? "h-full min-h-[420px]" : "h-56 md:h-full min-h-[240px]"}`}>
                <Image
                  src={study.image}
                  alt={study.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={index === 0 ? "60vw" : "40vw"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-accent text-white mb-3">
                    {study.result}
                  </span>
                  <span className="block text-xs font-semibold text-accent uppercase tracking-widest mb-2">
                    {study.category}
                  </span>
                  <h3 className={`font-heading font-bold text-white leading-tight ${index === 0 ? "text-2xl md:text-3xl" : "text-xl"}`}>
                    {study.title}
                  </h3>
                  <p className={`mt-2 text-white/70 leading-relaxed ${index === 0 ? "text-base max-w-lg" : "text-sm line-clamp-2"}`}>
                    {study.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
