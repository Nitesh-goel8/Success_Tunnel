"use client";

import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/constants/faqs";
import { generateFAQSchema } from "@/lib/seo/structured-data";
import { MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import Link from "next/link";

export function FAQSection() {
  const schema = generateFAQSchema(faqs);

  return (
    <section className="section-padding bg-background relative">
      <div className="absolute inset-0 bg-dots opacity-30" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-custom relative">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2 lg:sticky lg:top-32 lg:self-start">
            <SectionHeading
              badge="FAQ"
              title="Got Questions?"
              subtitle="Everything you need to know before getting started."
              centered={false}
              className="mb-8"
            />

            <div className="rounded-2xl border border-border bg-card p-6 card-shadow">
              <p className="text-sm text-text-muted mb-5">
                Can&apos;t find your answer? Our team is happy to help.
              </p>
              <div className="space-y-3">
                <a
                  href={siteConfig.links.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors text-sm font-semibold"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={siteConfig.links.phone}
                  className="flex items-center gap-3 w-full px-4 py-3 rounded-xl bg-secondary/10 text-secondary hover:bg-secondary hover:text-white transition-colors text-sm font-semibold"
                >
                  <Phone className="h-4 w-4" />
                  Call {siteConfig.phone}
                </a>
              </div>
              <Link
                href={siteConfig.links.consultation}
                className="block mt-4 text-center text-sm font-semibold text-secondary hover:underline"
              >
                Or book a free consultation →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Accordion type="single" collapsible className="w-full space-y-3">
              {faqs.map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border border-border rounded-2xl px-5 bg-card data-[state=open]:shadow-md data-[state=open]:border-secondary/20 transition-all duration-300"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-text-muted leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
