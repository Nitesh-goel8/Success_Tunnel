"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";

const highlights = [
  "50+ Global Strategy Partners",
  "Institutional-Grade Quality",
  "Bespoke Family Office Support",
  "Specialized NRI Desk",
];

export function AboutPreview() {
  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 md:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl border border-primary/5">
              <Image
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="Success Tunnel Executive Team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
            </div>

            {/* Floating Achievement Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-8 -right-4 md:-bottom-10 md:-right-6 bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-border"
            >
              <div className="font-heading text-4xl font-extrabold text-primary mb-1">15+</div>
              <div className="text-[10px] text-text-muted font-extrabold uppercase tracking-widest">
                Years of Influence
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeading
              badge="Institutional Integrity"
              title="Built on Trust. Driven by Excellence."
              subtitle="We bridge the gap between high-level institutional strategy and personalized private advisory."
              centered={false}
              className="mb-8"
            />

            <p className="text-text-muted leading-relaxed text-lg mb-8 font-medium">
              Founded in 2008 with a vision to revolutionize the advisory landscape, Success Tunnel has emerged as a landmark for strategic excellence across India and beyond.
            </p>

            <ul className="grid sm:grid-cols-2 gap-y-4 gap-x-8 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-bold text-primary/80">
                  <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-3 w-3 text-accent" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-6 items-center">
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-white px-8 group font-bold">
                <Link href="/about">
                  The Full Narrative
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform ml-2" />
                </Link>
              </Button>
              <Link href="/contact" className="text-sm font-extrabold uppercase tracking-widest text-primary hover:text-accent transition-colors">
                Meet the Partners
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
