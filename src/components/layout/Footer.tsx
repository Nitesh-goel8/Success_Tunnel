"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Mail, MapPin, MessageCircle, ArrowRight, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";
import { services } from "@/constants/services";
import { Button } from "@/components/ui/button";

const footerLinks = {
  services: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })),
  company: [
    { href: "/about", label: "About Us" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" },
    { href: "/book-consultation", label: "Book Consultation" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
};

export function Footer() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      {/* Decorative Branding Watermark */}
      <div className="absolute bottom-0 right-0 p-10 opacity-[0.03] pointer-events-none hidden lg:block">
        <h2 className="text-[12rem] font-bold font-heading leading-none">ST</h2>
      </div>

      {/* Primary Footer Content */}
      <div className="container-custom py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-8 group">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="text-primary font-heading font-bold text-base">ST</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">Success Tunnel</span>
            </Link>
            <p className="text-white/50 text-sm leading-loose max-w-xs mb-8 font-medium">
              Elite institutional-grade advisory for finance, education, and real estate. Architecting multi-generational success since 2008.
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent transition-all duration-300"
                aria-label="LinkedIn"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 114.126 0 2.063 2.063 0 01-2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Service Links */}
          <div>
            <h4 className="font-heading font-extrabold text-[10px] uppercase tracking-[0.2em] mb-10 text-white/40">Our Architecture</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors font-semibold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-heading font-extrabold text-[10px] uppercase tracking-[0.2em] mb-10 text-white/40">Registry</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors font-semibold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-heading font-extrabold text-[10px] uppercase tracking-[0.2em] mb-10 text-white/40">Briefing Room</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-1" />
                <span className="text-sm text-white/50 leading-relaxed font-semibold">{siteConfig.address.full}</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-4 w-4 text-accent shrink-0" />
                <a href={siteConfig.links.phone} className="text-sm text-white/50 hover:text-white transition-colors font-semibold">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-4 w-4 text-accent shrink-0" />
                <a href={siteConfig.links.email} className="text-sm text-white/50 hover:text-white transition-colors font-semibold">
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-white/30 font-bold tracking-widest uppercase">
            © {new Date().getFullYear()} Success Tunnel Advisory. Elite Protocol Enabled.
          </p>
          <div className="flex gap-8">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="text-[11px] text-white/30 hover:text-white transition-colors font-bold tracking-widest uppercase">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
