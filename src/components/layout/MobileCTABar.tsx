"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileCTABar() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(window.location.pathname.startsWith("/admin"));
  }, []);

  if (isAdmin) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-lg border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-3 divide-x divide-border">
        <a
          href={siteConfig.links.phone}
          className="flex flex-col items-center justify-center gap-1 py-3 text-primary hover:bg-secondary/5 transition-colors active:bg-secondary/10"
        >
          <Phone className="h-5 w-5 text-secondary" />
          <span className="text-[10px] font-semibold">Call</span>
        </a>
        <a
          href={siteConfig.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-3 text-primary hover:bg-[#25D366]/5 transition-colors active:bg-[#25D366]/10"
        >
          <MessageCircle className="h-5 w-5 text-[#25D366]" />
          <span className="text-[10px] font-semibold">WhatsApp</span>
        </a>
        <Link
          href={siteConfig.links.consultation}
          className="flex flex-col items-center justify-center gap-1 py-3 bg-secondary/5 hover:bg-secondary/10 transition-colors active:bg-secondary/15"
        >
          <Calendar className="h-5 w-5 text-secondary" />
          <span className="text-[10px] font-semibold text-secondary">Book Free</span>
        </Link>
      </div>
    </div>
  );
}
