"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

export function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    const hideTimer = setTimeout(() => setShowTooltip(false), 12000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (isAdmin) return null;

  return (
    <div className="fixed bottom-[10.5rem] md:bottom-24 right-4 md:right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.9 }}
            className="bg-primary rounded-2xl shadow-2xl px-5 py-4 text-sm max-w-[220px] border border-white/10"
          >
            <p className="font-bold text-accent text-xs uppercase tracking-widest mb-1">Elite Protocol</p>
            <p className="text-white/80 text-[11px] leading-relaxed font-medium">Connect directly with priority support for executive briefings.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={siteConfig.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-primary text-white shadow-2xl shadow-primary/20 hover:scale-110 transition-all duration-300 border border-white/10"
        aria-label="Priority Chat on WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        <span className="absolute inset-0 rounded-2xl bg-accent animate-ping opacity-10" />
        <MessageCircle className="h-6 w-6 text-accent group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
}
