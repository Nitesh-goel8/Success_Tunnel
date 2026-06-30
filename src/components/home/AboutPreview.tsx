"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

const highlights = [
  "50+ expert advisors",
  "7 specialized practices",
  "Pan-India presence",
  "NRI desk available",
];

export function AboutPreview() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-secondary/20 to-accent/20 rounded-[2rem] blur-2xl opacity-60" />
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] card-shadow-lg ring-1 ring-border/50">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Success Tunnel team collaborating"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-5 -right-4 md:bottom-6 md:-right-6 glass rounded-2xl p-5 md:p-6 card-shadow-lg border border-white/50"
            >
              <div className="font-heading text-3xl md:text-4xl font-bold gradient-text">12+</div>
              <div className="text-sm text-text-muted font-medium">Years of Excellence</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -top-4 -left-4 md:-top-6 md:-left-6 glass rounded-2xl px-5 py-4 card-shadow-lg border border-white/50 hidden sm:block"
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-accent ring-2 ring-white" />
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-primary">50+ Experts</div>
                  <div className="text-xs text-text-muted">On your side</div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionHeading
              badge="About Us"
              title="Building Success Stories Since 2013"
              subtitle="We've helped over 15,000 clients navigate complex decisions across business, finance, education, and real estate."
              centered={false}
              className="mb-6"
            />

            <ul className="grid grid-cols-2 gap-3 mb-6">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-text-muted">
                  <CheckCircle2 className="h-4 w-4 text-accent shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <p className="text-text-muted leading-relaxed mb-4">
              Founded in Gurugram with a vision to democratize premium consultancy, Success Tunnel has grown into one of India&apos;s most trusted advisory firms.
            </p>
            <p className="text-text-muted leading-relaxed mb-8">
              We believe every client deserves institutional-grade advisory, regardless of scale — strategy, finance, and execution under one roof.
            </p>
            <Button asChild size="lg" className="group">
              <Link href="/about">
                Learn Our Story
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
