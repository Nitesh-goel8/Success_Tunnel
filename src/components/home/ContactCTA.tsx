"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { CTAButtons } from "@/components/shared/CTAButtons";

export function ContactCTA() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-accent animate-gradient opacity-90" />
      <div className="absolute inset-0 bg-dots-light opacity-20" />

      {/* Decorative rings */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white/10" />
      <div className="absolute -bottom-32 -left-32 w-[30rem] h-[30rem] rounded-full border border-white/10" />

      <div className="container-custom relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-white/15 text-white/90 text-sm font-medium backdrop-blur-sm border border-white/20">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Avg. response time: under 2 hours
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
            Your Success Story Starts Here
          </h2>
          <p className="text-base md:text-lg text-white/75 max-w-xl mx-auto mb-10 leading-relaxed">
            Book a free 30-minute consultation. Walk away with clarity — whether you work with us or not.
          </p>
          <CTAButtons variant="light" size="lg" className="justify-center" />
          <p className="mt-8 text-sm text-white/50">
            Or visit our{" "}
            <Link href="/contact" className="text-white/80 underline underline-offset-2 hover:text-white transition-colors">
              contact page
            </Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
