import type { Metadata } from "next";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description: "Schedule a free 30-minute consultation with Success Tunnel's expert advisors. No obligations, just clarity.",
};

const benefits = [
  "Free 30-minute discovery session",
  "Personalized advisory recommendations",
  "No obligation to proceed",
  "Expert from your domain",
  "Available in-person or virtual",
];

export default function BookConsultationPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-primary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 text-white/90">
              Free Consultation
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Book Your Free Consultation
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Take the first step toward achieving your goals. Our experts are ready to listen and guide.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-heading text-2xl font-bold text-primary mb-6">What to Expect</h2>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-text-muted">{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-6 rounded-2xl bg-secondary/5 border border-secondary/10">
                <p className="text-sm text-text-muted">
                  <strong className="text-primary">Pro tip:</strong> Come prepared with your key questions and any relevant documents. The more we understand your situation, the more value we can deliver in your session.
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8 card-shadow">
                <h2 className="font-heading text-2xl font-bold text-primary mb-2">Schedule Your Session</h2>
                <p className="text-sm text-text-muted mb-6">Choose a convenient date and time. We&apos;ll confirm via email.</p>
                <ConsultationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
