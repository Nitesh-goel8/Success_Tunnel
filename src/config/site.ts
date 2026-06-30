export const siteConfig = {
  name: "Success Tunnel",
  tagline: "Your Trusted Partner for Growth, Finance, Education & Real Estate Success.",
  description:
    "Success Tunnel is a premier multi-service consultancy delivering expert guidance in business strategy, financial planning, education advisory, investment management, and real estate solutions across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://successtunnel.com",
  ogImage: "/og-image.jpg",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  email: "hello@successtunnel.com",
  address: {
    street: "Tower A, Level 12, Cyber Hub",
    city: "Gurugram",
    state: "Haryana",
    pincode: "122002",
    country: "India",
    full: "Tower A, Level 12, Cyber Hub, DLF Phase 2, Gurugram, Haryana 122002, India",
    coordinates: { lat: 28.4941, lng: 77.0882 },
  },
  businessHours: {
    weekdays: "Monday – Saturday: 9:00 AM – 7:00 PM",
    sunday: "Sunday: By Appointment Only",
  },
  social: {
    linkedin: "https://linkedin.com/company/success-tunnel",
    twitter: "https://twitter.com/successtunnel",
    instagram: "https://instagram.com/successtunnel",
    facebook: "https://facebook.com/successtunnel",
    youtube: "https://youtube.com/@successtunnel",
  },
  links: {
    whatsapp: "https://wa.me/919876543210",
    phone: "tel:+919876543210",
    email: "mailto:hello@successtunnel.com",
    consultation: "/book-consultation",
    contact: "/contact",
  },
} as const;

export type SiteConfig = typeof siteConfig;
