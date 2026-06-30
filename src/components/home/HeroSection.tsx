"use client";

import { motion } from "framer-motion";
import { CTAButtons } from "@/components/shared/CTAButtons";
import { TrustBadges, ScrollIndicator } from "@/components/shared/TrustBadges";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { RotatingText } from "@/components/shared/RotatingText";
import { siteConfig } from "@/config/site";
import { statistics } from "@/constants/stats";

export function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover scale-105"
          poster="https://images.unsplash.com/photo-1486406146928-c627a92ad1ab?w=1920&q=80"
        >
          <source
            src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 bg-dots-light opacity-30" />
      </div>

      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-secondary/25 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/5 w-80 h-80 bg-accent/20 rounded-full blur-[80px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container-custom relative z-10 pt-28 pb-32 md:pb-24">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="inline-flex items-center gap-2.5 mb-7 px-4 py-2 rounded-full text-xs font-semibold tracking-widest uppercase bg-white/8 text-white/90 backdrop-blur-md border border-white/15 shadow-lg shadow-black/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              India&apos;s Premier Consultancy
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[2rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold text-white leading-[1.08] tracking-tight"
          >
            Expert{" "}
            <RotatingText />
            <br className="hidden sm:block" />
            <span className="text-white/95">Advisory You Can Trust</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-white/65 max-w-xl leading-relaxed"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9"
          >
            <CTAButtons variant="light" size="lg" />
          </motion.div>

          <TrustBadges />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4"
        >
          {statistics.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="glass-dark rounded-2xl p-4 md:p-6 text-center card-hover group border border-white/10"
            >
              <div className="font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white group-hover:text-accent transition-colors duration-300">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1.5 text-[10px] sm:text-xs md:text-sm text-white/50 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
