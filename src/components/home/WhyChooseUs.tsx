"use client";

import { motion } from "framer-motion";
import { Shield, Zap, HeartHandshake, Award, Clock, Globe } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";

const reasons = [
  {
    icon: Shield,
    title: "Trusted Expertise",
    description: "50+ advisors from McKinsey, BCG, Big Four & top institutions.",
    className: "md:col-span-2 md:row-span-2",
    accent: "from-secondary/20 to-secondary/5",
  },
  {
    icon: Zap,
    title: "Fast Results",
    description: "Actionable strategies delivered in weeks, not months.",
    className: "md:col-span-1",
    accent: "from-accent/20 to-accent/5",
  },
  {
    icon: HeartHandshake,
    title: "Personal Touch",
    description: "Dedicated advisor for every client journey.",
    className: "md:col-span-1",
    accent: "from-warning/20 to-warning/5",
  },
  {
    icon: Award,
    title: "98% Satisfaction",
    description: "Industry-leading client retention & referrals.",
    className: "md:col-span-1",
    accent: "from-success/20 to-success/5",
  },
  {
    icon: Clock,
    title: "Free Consultation",
    description: "30-minute discovery call, zero obligation.",
    className: "md:col-span-1",
    accent: "from-secondary/15 to-accent/10",
  },
  {
    icon: Globe,
    title: "Pan-India + NRI",
    description: "Serving clients across India and 12+ countries.",
    className: "md:col-span-2",
    accent: "from-primary/10 to-secondary/5",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-40" />
      <div className="container-custom relative">
        <SectionHeading
          badge="Why Us"
          title="The Success Tunnel Difference"
          subtitle="We're not just consultants — we're partners invested in your outcomes."
        />

        <div className="grid md:grid-cols-4 gap-4 md:gap-5">
          {reasons.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className={`group relative rounded-3xl border border-border/80 bg-card p-6 md:p-8 card-hover overflow-hidden ${item.className}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 group-hover:bg-white/80 flex items-center justify-center mb-5 transition-colors duration-300">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading text-lg md:text-xl font-semibold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
