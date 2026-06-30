"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { newsletterSchema, type NewsletterFormData } from "@/lib/validations/schemas";

export function NewsletterSection() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Failed to subscribe");
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-mesh opacity-80" />
      <div className="absolute inset-0 bg-primary/95" />

      <div className="container-custom relative z-10 max-w-2xl text-center">
        <SectionHeading
          badge="Newsletter"
          title="Stay Ahead of the Curve"
          subtitle="Expert insights on business, finance, education & real estate — straight to your inbox."
          light
        />

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 text-accent"
          >
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">You&apos;re subscribed! Welcome aboard.</span>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Input
                {...register("email")}
                type="email"
                placeholder="you@email.com"
                className="h-13 bg-white/10 border-white/20 text-white placeholder:text-white/40 focus:border-accent focus:ring-accent/20 pr-4"
              />
            </div>
            <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="shrink-0 shadow-lg shadow-accent/25">
              <Send className="h-4 w-4" />
              {isSubmitting ? "..." : "Subscribe"}
            </Button>
          </form>
        )}
        {(errors.email || error) && (
          <p className="mt-3 text-sm text-red-300">{errors.email?.message || error}</p>
        )}
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/40">
          <Sparkles className="h-3 w-3" />
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
