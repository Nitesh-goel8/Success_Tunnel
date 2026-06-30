import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { services } from "@/constants/services";

export const metadata: Metadata = {
  title: "Our Services",
  description: "Explore Success Tunnel's comprehensive advisory services — business, financial, education, investment, and real estate consultancy.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-primary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 text-white/90">
              Services
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Comprehensive Advisory Solutions
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Seven specialized practices, one integrated approach. Whatever your challenge, we have the expertise to guide you.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="space-y-8">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col md:flex-row gap-6 rounded-2xl border border-border bg-card overflow-hidden card-hover"
              >
                <div className={`relative w-full md:w-80 h-56 md:h-auto shrink-0 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="320px"
                  />
                </div>
                <div className={`flex-1 p-6 md:p-8 flex flex-col justify-center ${index % 2 === 1 ? "md:order-1" : ""}`}>
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                    Service {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-heading text-2xl font-bold text-primary mt-2 group-hover:text-secondary transition-colors">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-text-muted leading-relaxed">{service.shortDescription}</p>
                  <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-secondary group-hover:gap-2 transition-all">
                    Explore Service <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
