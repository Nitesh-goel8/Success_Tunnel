"use client";

import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { MobileCTABar } from "./MobileCTABar";
import { BackToTop } from "./BackToTop";
import { ChatWidget } from "@/components/chat/ChatWidget";

export function EngagementWidgets() {
  return (
    <>
      <ChatWidget />
      <FloatingWhatsApp />
      <MobileCTABar />
      <BackToTop />
    </>
  );
}
