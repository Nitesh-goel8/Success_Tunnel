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
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(centered && "text-center", "mb-14 md:mb-20", className)}
    >
      {badge && (
        <div className={cn("inline-block", centered && "mx-auto")}>
          <span
            className={cn(
              "inline-flex items-center gap-2.5 mb-6 px-5 py-1.5 rounded-full text-[10px] font-extrabold tracking-[0.14em] uppercase border transition-all duration-300",
              light
                ? "bg-white/10 text-white border-white/20"
                : "bg-primary/5 text-primary border-primary/10"
            )}
          >
            <span className={cn("w-2 h-2 rounded-full", light ? "bg-accent" : "bg-accent animate-pulse")} />
            {badge}
          </span>
        </div>
      )}
      <h2
        className={cn(
          "font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.05] max-w-4xl",
          centered && "mx-auto",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      <div
        className={cn(
          "mt-8 h-[2px] rounded-full",
          centered && "mx-auto",
          light ? "w-20 bg-white/40" : "w-16 bg-accent"
        )}
      />
      {subtitle && (
        <p
          className={cn(
            "mt-8 text-lg md:text-xl max-w-2xl leading-relaxed font-medium",
            centered && "mx-auto",
            light ? "text-white/70" : "text-text-muted"
          )}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
