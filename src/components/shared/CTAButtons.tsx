import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

interface CTAButtonsProps {
  variant?: "default" | "light";
  size?: "default" | "lg";
  className?: string;
}

export function CTAButtons({ variant = "default", size = "default", className }: CTAButtonsProps) {
  const isLight = variant === "light";

  return (
    <div className={`flex flex-wrap gap-3 ${className ?? ""}`}>
      <Button asChild variant={isLight ? "white" : "default"} size={size}>
        <Link href={siteConfig.links.consultation}>
          <Calendar className="h-4 w-4" />
          Book Consultation
        </Link>
      </Button>
      <Button asChild variant={isLight ? "outline" : "accent"} size={size} className={isLight ? "border-white text-white hover:bg-white hover:text-primary" : ""}>
        <a href={siteConfig.links.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </Button>
      <Button asChild variant="ghost" size={size} className={isLight ? "text-white hover:bg-white/10" : ""}>
        <a href={siteConfig.links.phone}>
          <Phone className="h-4 w-4" />
          Call Now
        </a>
      </Button>
    </div>
  );
}
