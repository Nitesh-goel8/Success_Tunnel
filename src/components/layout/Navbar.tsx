"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { services } from "@/constants/services";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { 
    href: "/services", 
    label: "Services", 
    children: services.map((s) => ({ 
      href: `/services/${s.slug}`, 
      label: s.title,
      description: s.description.substring(0, 40) + "..." 
    })) 
  },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) setMobileOpen(false);
  }, [pathname]);

  if (isAdmin) return null;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled 
          ? "bg-white/80 backdrop-blur-md border-border py-3 shadow-sm" 
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center group-hover:scale-105 transition-transform">
              <span className="text-white font-heading font-bold text-base">ST</span>
            </div>
            <span className={cn(
              "font-heading font-bold text-lg tracking-tight transition-colors",
              isScrolled ? "text-primary" : "text-primary"
            )}>
              Success Tunnel
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
               link.children ? (
                <div
                  key={link.href}
                  className="relative group/nav"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button className="flex items-center gap-1.5 text-sm font-bold text-primary/70 hover:text-primary transition-colors py-2">
                    {link.label}
                    <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", servicesOpen && "rotate-180")} />
                  </button>
                  
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[480px] bg-white rounded-2xl p-6 shadow-2xl border border-border overflow-hidden"
                      >
                         <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                           {link.children.map((child) => (
                             <Link
                               key={child.href}
                               href={child.href}
                               className="group/item block p-3 rounded-xl hover:bg-gray-50 transition-colors"
                             >
                                <p className="text-sm font-bold text-primary group-hover/item:text-secondary transition-colors mb-0.5">
                                  {child.label}
                                </p>
                                <p className="text-[11px] text-text-muted leading-snug">
                                  Expert advisory for growth and success.
                                </p>
                             </Link>
                           ))}
                         </div>
                         <div className="mt-6 pt-4 border-t border-border flex justify-between items-center">
                            <p className="text-xs text-text-muted font-medium">Need a custom plan?</p>
                            <Link href="/services" className="text-xs font-bold text-secondary flex items-center gap-1 hover:gap-2 transition-all">
                               Explore All <ArrowRight className="h-3 w-3" />
                            </Link>
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
               ) : (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  className={cn(
                    "text-sm font-bold transition-colors py-2",
                    pathname === link.href ? "text-primary underline decoration-2 underline-offset-8" : "text-primary/70 hover:text-primary"
                  )}
                >
                  {link.label}
                </Link>
               )
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link 
              href="/contact" 
              className="text-sm font-bold text-primary/70 hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <Button asChild className="rounded-full px-6 bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/10">
              <Link href={siteConfig.links.consultation}>
                Book Consultation
              </Link>
            </Button>
          </div>

          <button
            className="lg:hidden p-2 rounded-xl text-primary hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-border shadow-2xl p-6"
            >
              <div className="flex flex-col gap-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-base font-bold transition-colors",
                      pathname === link.href ? "text-secondary" : "text-primary"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact"
                  className="text-base font-bold text-primary"
                >
                  Contact
                </Link>
                <div className="pt-4 border-t border-border mt-2">
                   <Button asChild className="w-full rounded-full" size="lg">
                    <Link href={siteConfig.links.consultation}>
                      Get Started
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
