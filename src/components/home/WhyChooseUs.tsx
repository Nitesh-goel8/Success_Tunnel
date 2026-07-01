"use client";

import { motion } from "framer-motion";
import { Shield, Zap, HeartHandshake, Award, Search, Globe } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

const advantages = [
  {
    icon: Shield,
    title: "Institutional Heritage",
    description: "Our advisors bring experience from McKinsey, BCG, and the Big Four to your private portfolio.",
    color: "accent"
  },
  {
    icon: Search,
    title: "Unbiased Architecture",
    description: "We maintain 100% independence, ensuring your strategy is built for your outcomes, not commissions.",
    color: "secondary"
  },
  {
    icon: Award,
    title: "Proven Outcomes",
    description: "A demonstrated track record of 98% client retention through volatile market cycles.",
    color: "accent"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Sophisticated cross-border advisory for NRIs and global investors across 12+ countries.",
    color: "secondary"
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-[#F9FAFB] relative overflow-hidden">
      {/* Decorative Branding */}
      <div className="absolute top-0 left-0 p-20 opacity-[0.02] pointer-events-none">
        <h2 className="text-[15rem] font-bold font-heading leading-none">ELITE</h2>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div className="sticky top-32">
            <SectionHeading
              badge="The Elite Advantage"
              title="A Protocol of Excellence."
              subtitle="We don't just provide answers; we architect foundations. Success Tunnel is built on three decades of combined expertise in complex wealth and growth management."
              centered={false}
              className="mb-0"
            />

            <div className="mt-12 space-y-8">
               <div className="p-8 bg-white rounded-3xl border border-primary/5 shadow-sm">
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Award className="h-5 w-5 text-accent" />
                     </div>
                     <h4 className="text-sm font-extrabold uppercase tracking-widest text-primary">Certified Merit</h4>
                  </div>
                  <p className="text-text-muted text-sm leading-relaxed italic">
                    "Success Tunnel represents the rare intersection of deep institutional knowledge and bespoke private care. They are the only advisors I trust with my multi-generational planning."
                  </p>
                  <div className="mt-4 flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-gray-200" />
                     <div>
                        <p className="text-[11px] font-bold text-primary">Dr. Vikram Mehra</p>
                        <p className="text-[10px] text-text-muted font-medium">Founder, Mehra Capital</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
            {advantages.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-[2.5rem] bg-white border border-border/50 hover:border-accent/30 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]"
              >
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500",
                  item.color === "accent" ? "bg-accent/5 text-accent group-hover:bg-accent group-hover:text-white" : "bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white"
                )}>
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed font-medium">
                  {item.description}
                </p>
              </motion.div>
            ))}

            {/* CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="sm:col-span-2 p-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] mt-4"
            >
               <div className="bg-white rounded-[2.4rem] p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div>
                    <h4 className="text-2xl font-bold text-primary mb-2">Ready to architect your success?</h4>
                    <p className="text-text-muted text-sm font-medium">Book your private strategy briefing today.</p>
                  </div>
                  <button className="px-8 py-3.5 bg-primary text-white rounded-full font-bold text-sm hover:scale-105 transition-transform shrink-0">
                    Get Started →
                  </button>
               </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
