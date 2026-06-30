import type { Metadata } from "next";
import { Phone, Mail, MapPin, MessageCircle, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Success Tunnel. Call, WhatsApp, email, or fill out our enquiry form for expert consultancy guidance.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-primary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 text-white/90">
              Contact
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Let&apos;s Start a Conversation
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Whether you have a question or want to discuss your goals, our team is here to help.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2 space-y-6">
              <SectionHeading
                badge="Reach Us"
                title="Contact Information"
                subtitle="Multiple ways to connect with our team."
                centered={false}
                className="mb-8"
              />

              {[
                { icon: Phone, label: "Phone", value: siteConfig.phone, href: siteConfig.links.phone },
                { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: siteConfig.links.whatsapp },
                { icon: Mail, label: "Email", value: siteConfig.email, href: siteConfig.links.email },
                { icon: MapPin, label: "Office", value: siteConfig.address.full, href: `https://maps.google.com/?q=${encodeURIComponent(siteConfig.address.full)}` },
                { icon: Clock, label: "Hours", value: siteConfig.businessHours.weekdays, href: undefined },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4 p-4 rounded-xl border border-border bg-card">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-text-muted uppercase tracking-wider">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-primary hover:text-secondary transition-colors mt-1 block">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm text-primary mt-1">{item.value}</div>
                    )}
                  </div>
                </div>
              ))}

              <div className="rounded-2xl overflow-hidden h-64 border border-border">
                <iframe
                  title="Success Tunnel Office Location"
                  src={`https://maps.google.com/maps?q=${siteConfig.address.coordinates.lat},${siteConfig.address.coordinates.lng}&z=15&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-card p-6 md:p-8 card-shadow">
                <h2 className="font-heading text-2xl font-bold text-primary mb-2">Send an Enquiry</h2>
                <p className="text-sm text-text-muted mb-6">Fill out the form and we&apos;ll respond within 2 business hours.</p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
