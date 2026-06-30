"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("announcement-dismissed");
    if (!dismissed) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="relative z-[60] bg-gradient-to-r from-secondary to-accent text-white text-sm">
      <div className="container-custom flex items-center justify-center gap-2 py-2.5 pr-10">
        <Sparkles className="h-4 w-4 shrink-0 animate-pulse" />
        <p className="text-center">
          <span className="font-semibold">Free 30-min consultation</span>
          <span className="hidden sm:inline"> — no obligation, expert advice tailored to you.</span>
          {" "}
          <Link
            href={siteConfig.links.consultation}
            className="underline underline-offset-2 font-semibold hover:text-white/90"
          >
            Book now →
          </Link>
        </p>
        <button
          onClick={() => {
            setVisible(false);
            sessionStorage.setItem("announcement-dismissed", "true");
          }}
          className="absolute right-4 p-1 rounded-lg hover:bg-white/20 transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
