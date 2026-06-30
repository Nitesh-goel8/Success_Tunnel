"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone, MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { siteConfig } from "@/config/site";
import { services } from "@/constants/services";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", children: services.map((s) => ({ href: `/services/${s.slug}`, label: s.title })) },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(pathname.startsWith("/admin"));
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  if (isAdmin) return null;

  const linkClass = (href: string) =>
    cn(
      "px-4 py-2 text-sm font-medium transition-colors rounded-lg",
      isActive(href)
        ? "text-white bg-white/15"
        : "text-white/80 hover:text-white hover:bg-white/10"
    );

  return (
    <>
      <AnnouncementBar />
      <header
        className={cn(
          "sticky top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "glass-dark shadow-lg py-3" : "bg-primary/30 backdrop-blur-md py-4"
        )}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-105 transition-transform">
                <span className="text-white font-heading font-bold text-lg">ST</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-heading font-bold text-lg text-white group-hover:text-accent transition-colors">
                  Success Tunnel
                </span>
              </div>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <button className={cn("flex items-center gap-1", linkClass(link.href))}>
                      {link.label}
                      <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
                    </button>
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-80 rounded-2xl glass p-2 shadow-xl"
                        >
                          <p className="px-4 py-2 text-xs font-semibold text-text-muted uppercase tracking-wider">
                            Our Services
                          </p>
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className={cn(
                                "block px-4 py-3 text-sm rounded-xl transition-colors",
                                pathname === child.href
                                  ? "bg-secondary/10 text-secondary font-medium"
                                  : "text-primary hover:bg-secondary/10 hover:text-secondary"
                              )}
                            >
                              {child.label}
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="block px-4 py-3 text-sm font-semibold text-secondary rounded-xl hover:bg-secondary/10 transition-colors border-t border-border mt-1"
                          >
                            View All Services →
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link key={link.href} href={link.href} className={linkClass(link.href)}>
                    {link.label}
                  </Link>
                )
              )}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <Button asChild variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button asChild variant="default" size="sm" className="shadow-lg shadow-secondary/30">
                <Link href={siteConfig.links.consultation}>
                  <Calendar className="h-4 w-4" />
                  Book Free Consultation
                </Link>
              </Button>
            </div>

            <button
              className="lg:hidden p-2.5 rounded-xl text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </nav>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-3 rounded-2xl glass overflow-hidden"
              >
                <div className="p-3">
                  {navLinks.map((link) => (
                    <div key={link.href}>
                      <Link
                        href={link.href}
                        className={cn(
                          "block px-4 py-3.5 text-sm font-medium rounded-xl transition-colors",
                          isActive(link.href) ? "bg-secondary/10 text-secondary" : "text-primary hover:bg-secondary/5"
                        )}
                      >
                        {link.label}
                      </Link>
                      {link.children?.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            "block px-8 py-2.5 text-sm rounded-xl transition-colors",
                            pathname === child.href ? "text-secondary font-medium" : "text-text-muted hover:bg-secondary/5"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 p-3 border-t border-border bg-background/50">
                  <Button asChild variant="outline" size="sm">
                    <a href={siteConfig.links.phone}>
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white">
                    <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
                <div className="p-3 pt-0">
                  <Button asChild className="w-full" size="lg">
                    <Link href={siteConfig.links.consultation}>
                      <Calendar className="h-4 w-4" />
                      Book Free Consultation
                    </Link>
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
