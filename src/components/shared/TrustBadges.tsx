"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Users, ChevronDown } from "lucide-react";

const badges = [
  { icon: Shield, text: "Trusted Advisors" },
  { icon: Clock, text: "Free Consultation" },
  { icon: Users, text: "15,000+ Happy Clients" },
];

export function TrustBadges() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      className="flex flex-wrap gap-3 mt-8"
    >
      {badges.map((badge) => (
        <div
          key={badge.text}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 text-white/90 text-sm"
        >
          <badge.icon className="h-4 w-4 text-accent" />
          <span className="font-medium">{badge.text}</span>
        </div>
      ))}
    </motion.div>
  );
}

export function ScrollIndicator() {
  return (
    <motion.a
      href="#services"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5, duration: 0.8 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors cursor-pointer"
    >
      <span className="text-xs font-medium tracking-widest uppercase">Explore</span>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </motion.a>
  );
}
