"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Briefcase, TrendingUp, GraduationCap, LineChart,
  Building2, Store, Home, ArrowRight, MessageCircle,
} from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { services } from "@/constants/services";
import { siteConfig } from "@/config/site";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase, TrendingUp, GraduationCap, LineChart, Building2, Store, Home,
};

export function ServicesGrid() {
  return (
    <section id="services" className="section-padding bg-white scroll-mt-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-secondary/5 rounded-full blur-3xl" />
      <div className="container-custom relative">
        <SectionHeading
          badge="Our Services"
          title="How Can We Help You?"
          subtitle="Pick a service below — or book a free call and we'll guide you to the right fit."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Briefcase;
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <div className="group h-full rounded-3xl border border-border/80 bg-card overflow-hidden card-hover hover:border-secondary/20 transition-colors duration-300">
                  <Link href={`/services/${service.slug}`} className="block">
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-white/95 flex items-center justify-center shadow-lg">
                        <Icon className="h-6 w-6 text-secondary" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-xl font-semibold text-primary group-hover:text-secondary transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm text-text-muted leading-relaxed line-clamp-2">
                        {service.shortDescription}
                      </p>
                    </div>
                  </Link>

                  <div className="px-6 pb-6 flex gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-semibold text-secondary bg-secondary/10 hover:bg-secondary/15 transition-colors"
                    >
                      Learn More <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={`${siteConfig.links.whatsapp}?text=${encodeURIComponent(`Hi, I'm interested in ${service.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                      aria-label={`Ask about ${service.title} on WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
