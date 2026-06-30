import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Target, Eye, Heart, Award, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactCTA } from "@/components/home/ContactCTA";
import { Button } from "@/components/ui/button";
import { achievements, teamMembers } from "@/constants/stats";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Success Tunnel — India's premier multi-service consultancy with 12+ years of excellence serving 15,000+ clients.",
};

const values = [
  { icon: Target, title: "Client First", description: "Every decision we make starts with what's best for our clients." },
  { icon: Eye, title: "Transparency", description: "Clear communication, honest advice, and no hidden agendas." },
  { icon: Heart, title: "Integrity", description: "We uphold the highest ethical standards in every engagement." },
  { icon: Award, title: "Excellence", description: "Institutional-grade advisory accessible to everyone." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-20 gradient-primary">
        <div className="container-custom">
          <div className="max-w-3xl">
            <span className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-white/10 text-white/90">
              About Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Building India&apos;s Most Trusted Advisory Firm
            </h1>
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Since 2013, Success Tunnel has been the partner of choice for individuals and enterprises seeking expert guidance across business, finance, education, and real estate.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative rounded-3xl overflow-hidden aspect-video card-shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80"
                alt="Success Tunnel office"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-6">Our Story</h2>
              <p className="text-text-muted leading-relaxed mb-4">
                Success Tunnel was founded in 2013 by Rajesh Mehta, a former McKinsey consultant who saw a gap in the market: premium advisory services were accessible only to large corporations, while individuals and SMEs struggled to find trustworthy guidance.
              </p>
              <p className="text-text-muted leading-relaxed mb-4">
                Starting from a single office in Gurugram, we&apos;ve grown to serve 15,000+ clients across India and globally, with a team of 50+ experts spanning business strategy, financial planning, education counseling, investment advisory, and real estate.
              </p>
              <p className="text-text-muted leading-relaxed">
                Today, we&apos;re proud to be one of India&apos;s fastest-growing consultancy firms, with ₹500+ crore in assets under advisory and a 98% client satisfaction rate.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            <div className="rounded-2xl border border-border p-8 card-shadow">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-text-muted leading-relaxed">
                To democratize access to world-class advisory services, empowering every individual and business to make informed decisions that drive sustainable growth and prosperity.
              </p>
            </div>
            <div className="rounded-2xl border border-border p-8 card-shadow">
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-text-muted leading-relaxed">
                To become India&apos;s most trusted multi-service consultancy, recognized globally for integrity, expertise, and transformative client outcomes across every sector we serve.
              </p>
            </div>
          </div>

          <SectionHeading badge="Values" title="What We Stand For" subtitle="The principles that guide every interaction and decision." />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="rounded-2xl border border-border p-6 text-center card-hover">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-7 w-7 text-secondary" />
                </div>
                <h4 className="font-heading font-semibold text-primary mb-2">{value.title}</h4>
                <p className="text-sm text-text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading badge="Leadership" title="Meet Our Team" subtitle="Experienced professionals from top global firms." />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member) => (
              <div key={member.name} className="rounded-2xl border border-border overflow-hidden card-hover">
                <div className="relative h-64">
                  <Image src={member.image} alt={member.name} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
                <div className="p-5">
                  <h4 className="font-heading font-semibold text-primary">{member.name}</h4>
                  <p className="text-sm text-secondary font-medium">{member.role}</p>
                  <p className="mt-2 text-sm text-text-muted">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <SectionHeading badge="Founder" title="A Message from Our CEO" />

          <div className="rounded-2xl border border-border p-8 md:p-12 card-shadow">
            <p className="text-text-muted leading-relaxed mb-4 italic">
              &ldquo;When I started Success Tunnel, my goal was simple: make premium advisory accessible to everyone. Twelve years later, seeing 15,000 families and businesses achieve their goals validates every late night and every challenge we overcame.&rdquo;
            </p>
            <p className="text-text-muted leading-relaxed mb-6 italic">
              &ldquo;We don&apos;t just advise — we partner. Your success is our success, and that commitment drives everything we do.&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden">
                <Image src={teamMembers[0].image} alt="Rajesh Mehta" fill className="object-cover" sizes="56px" />
              </div>
              <div>
                <div className="font-heading font-semibold text-primary">Rajesh Mehta</div>
                <div className="text-sm text-text-muted">Founder & CEO</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <SectionHeading badge="Timeline" title="Our Journey" subtitle="Key milestones in our growth story." />

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border" />
            {achievements.map((item) => (
              <div key={item.year} className="relative pl-20 pb-12 last:pb-0">
                <div className="absolute left-4 w-8 h-8 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-white text-xs font-bold">{item.year.slice(2)}</span>
                </div>
                <div className="font-heading text-sm font-semibold text-secondary">{item.year}</div>
                <h4 className="font-heading text-lg font-semibold text-primary mt-1">{item.title}</h4>
                <p className="text-sm text-text-muted mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
