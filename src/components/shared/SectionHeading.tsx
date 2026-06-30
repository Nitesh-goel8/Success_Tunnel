"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  badge,
  title,
  subtitle,
  centered = true,
  className,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(centered && "text-center", "mb-12 md:mb-16", className)}
    >
      {badge && (
        <span
          className={cn(
            "inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border",
            light
              ? "bg-white/10 text-white/90 border-white/20"
              : "bg-secondary/8 text-secondary border-secondary/15"
          )}
        >
          <span className={cn("w-1.5 h-1.5 rounded-full", light ? "bg-accent" : "bg-secondary")} />
          {badge}
        </span>
      )}
      <h2
        className={cn(
          "font-heading text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.15]",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "mt-4 h-1 rounded-full",
          centered && "mx-auto",
          light ? "w-16 bg-white/30" : "w-16 bg-gradient-to-r from-secondary to-accent"
        )}
      />
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base md:text-lg max-w-2xl leading-relaxed",
            centered && "mx-auto",
            light ? "text-white/65" : "text-text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
