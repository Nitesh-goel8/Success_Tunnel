"use client";

import { motion } from "framer-motion";
import { CTAButtons } from "@/components/shared/CTAButtons";
import { TrustBadges, ScrollIndicator } from "@/components/shared/TrustBadges";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { RotatingText } from "@/components/shared/RotatingText";
import { siteConfig } from "@/config/site";
import { statistics } from "@/constants/stats";
import { ArrowRight, Star } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#eef4ff_48%,#ffffff_100%)] pt-20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
        <div className="absolute left-[6%] top-[12%] h-56 w-56 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute right-[8%] top-[10%] h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-[8%] left-[32%] h-64 w-64 rounded-full bg-sky-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,145,96,0.14),transparent_22%),radial-gradient(circle_at_20%_30%,rgba(30,64,175,0.12),transparent_25%),radial-gradient(circle_at_55%_75%,rgba(14,165,233,0.10),transparent_20%)]" />
        <div className="absolute inset-y-10 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/8 to-transparent lg:block" />
      </div>

      <div className="container-custom relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 mb-8"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary/70 px-1">
                Trusted by 500+ High-Net-Worth Individuals
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-5xl md:text-6xl lg:text-[5.5rem] font-extrabold text-primary leading-[0.95] tracking-tight mb-8"
            >
              Building <span className="text-secondary italic">Legacies</span>, <br /> 
              One Outcome <br /> 
              at a Time.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="max-w-xl text-lg leading-relaxed text-text-muted md:text-xl"
            >
              Elite global advisory for finance, education, and real estate. We don't just consult; we architect your success tunnel.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-5 mb-10 inline-flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-primary/10 bg-white/75 px-4 py-3 shadow-[0_18px_50px_rgba(3,7,18,0.08)] backdrop-blur"
            >
              <span className="text-sm font-semibold uppercase tracking-[0.24em] text-primary/55">
                Expert In
              </span>
              <span className="text-xl font-bold text-primary md:text-2xl">
                <RotatingText />
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <CTAButtons variant="primary" size="lg" />
              <div className="flex items-center gap-2 text-sm font-bold text-primary px-4 py-3 cursor-pointer group">
                Watch Methodology <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>

            <div className="mt-12 flex items-center gap-8">
               <div className="flex flex-col">
                  <span className="text-2xl font-bold font-heading text-primary flex items-center gap-1">
                    4.9 <Star className="h-4 w-4 fill-accent text-accent" />
                  </span>
                  <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Independent Rating</span>
               </div>
               <div className="w-[1px] h-10 bg-border" />
               <div className="flex flex-col">
                  <span className="text-2xl font-bold font-heading text-primary">15+</span>
                  <span className="text-xs text-text-muted font-bold uppercase tracking-wider">Years Excellence</span>
               </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative aspect-square max-w-[500px] ml-auto"
            >
               {/* Impactful Geometric Background */}
               <div className="absolute inset-4 rounded-[2rem] bg-[linear-gradient(135deg,#030712_0%,#153c93_55%,#5d7ee6_100%)] rotate-3 z-0 shadow-[0_30px_80px_rgba(30,64,175,0.25)]" />
               <div className="absolute -inset-6 rounded-[2.5rem] border border-white/60 bg-white/35 backdrop-blur-sm" />
               <div className="absolute inset-0 overflow-hidden rounded-3xl z-10 shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80" 
                    alt="Success Tunnel Professional" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                  
                  {/* Floating Stat Card */}
                  <div className="absolute bottom-6 left-6 right-6 p-6 glass rounded-2xl border-white/20">
                     <div className="flex justify-between items-end">
                        <div>
                           <p className="text-white/60 text-xs font-bold uppercase tracking-wider mb-1">AUM Managed</p>
                           <p className="text-white text-3xl font-extrabold font-heading">$2.4B+</p>
                        </div>
                        <div className="text-accent text-xs font-bold flex items-center gap-1 mb-1">
                           +12.5% YoY <ArrowRight className="h-3 w-3 -rotate-45" />
                        </div>
                     </div>
                  </div>
               </div>

               {/* Decorative Accents */}
               <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-accent/20 rounded-full animate-float" />
               <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" />
            </motion.div>
          </div>
        </div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
