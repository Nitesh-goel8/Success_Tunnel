import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { CTAButtons } from "@/components/shared/CTAButtons";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { services, getServiceBySlug, getRelatedServices } from "@/constants/services";
import { generateServiceSchema, generateBreadcrumbSchema } from "@/lib/seo/structured-data";
import { siteConfig } from "@/config/site";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | ${siteConfig.name}`,
      description: service.shortDescription,
      images: [{ url: service.image }],
    },
    alternates: { canonical: `${siteConfig.url}/services/${slug}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = getRelatedServices(service.relatedSlugs);
  const serviceSchema = generateServiceSchema(service);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: siteConfig.url },
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: service.title, url: `${siteConfig.url}/services/${slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src={service.image} alt={service.title} fill className="object-cover" priority sizes="100vw" />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        <div className="container-custom relative z-10">
          <nav className="text-sm text-white/60 mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{service.title}</span>
          </nav>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight">
            {service.title}
          </h1>
          <p className="mt-6 text-lg text-white/70 max-w-2xl">{service.shortDescription}</p>
          <div className="mt-8">
            <CTAButtons variant="light" />
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-primary mb-6">Overview</h2>
          <p className="text-text-muted leading-relaxed text-lg">{service.description}</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading badge="Benefits" title="Why Choose Our Service" subtitle="Key advantages of partnering with Success Tunnel." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {service.benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3 p-4 rounded-xl border border-border">
                <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-text">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading badge="Process" title="How It Works" subtitle="Our proven step-by-step approach." />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {service.process.map((step) => (
              <div key={step.step} className="rounded-2xl border border-border bg-card p-6 card-hover">
                <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-sm">{step.step}</span>
                </div>
                <h3 className="font-heading font-semibold text-primary mb-2">{step.title}</h3>
                <p className="text-sm text-text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeading badge="Pricing" title="Transparent Pricing" subtitle="Choose the plan that fits your needs." />
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {service.pricing.map((tier, index) => (
              <div
                key={tier.tier}
                className={`rounded-2xl border p-8 card-hover ${index === 1 ? "border-secondary bg-secondary/5 ring-2 ring-secondary/20" : "border-border"}`}
              >
                <h3 className="font-heading text-lg font-semibold text-primary">{tier.tier}</h3>
                <div className="mt-4 font-heading text-3xl font-bold text-secondary">{tier.price}</div>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-text-muted">
                      <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom max-w-3xl">
          <SectionHeading badge="FAQ" title="Common Questions" />
          <Accordion type="single" collapsible>
            {service.faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding bg-white">
          <div className="container-custom">
            <SectionHeading badge="Related" title="Related Services" />
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-border p-5 card-hover"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <Image src={rel.image} alt={rel.title} fill className="object-cover" sizes="80px" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-primary group-hover:text-secondary transition-colors">
                      {rel.title}
                    </h3>
                    <span className="inline-flex items-center gap-1 text-sm text-secondary mt-1">
                      Learn More <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
