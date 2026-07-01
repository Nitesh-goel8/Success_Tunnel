"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileCTABar() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-primary px-4 pb-6 pt-3 border-t border-white/10 shadow-[0_-10px_30px_rgba(3,7,18,0.3)]">
      <div className="flex items-center gap-3">
        <a
          href={siteConfig.links.phone}
          className="flex-1 flex items-center justify-center gap-2 h-12 rounded-2xl bg-white/5 border border-white/10 text-white active:scale-95 transition-transform"
        >
          <Phone className="h-4 w-4 text-accent" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Call</span>
        </a>
        <a
          href={siteConfig.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-2 h-12 rounded-2xl bg-white/5 border border-white/10 text-white active:scale-95 transition-transform"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Chat</span>
        </a>
        <Link
          href={siteConfig.links.consultation}
          className="flex-[1.5] flex items-center justify-center gap-2 h-12 rounded-2xl bg-accent text-white active:scale-95 transition-transform"
        >
          <Calendar className="h-4 w-4" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Reserve Briefing</span>
        </Link>
      </div>
    </div>
  );
}
