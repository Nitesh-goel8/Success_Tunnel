"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Trophy } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("announcement-dismissed");
    if (!dismissed) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="relative z-[60] bg-primary text-white text-[11px] font-bold uppercase tracking-[0.1em]">
      <div className="container-custom flex items-center justify-center gap-3 py-3 pr-12">
        <Trophy className="h-3.5 w-3.5 text-accent" />
        <p className="text-center">
          <span className="text-white/60">New for July 2026:</span>
          {" "}
          <span>Private Wealth Advisory Protocol Live</span>
          {" - "}
          <Link
            href={siteConfig.links.consultation}
            className="text-accent hover:underline underline-offset-4"
          >
            Access Briefing →
          </Link>
        </p>
        <button
          onClick={() => {
            setVisible(false);
            sessionStorage.setItem("announcement-dismissed", "true");
          }}
          className="absolute right-4 p-1 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
