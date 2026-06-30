import { siteConfig } from "@/config/site";
import { faqs } from "@/constants/faqs";
import { services } from "@/constants/services";

export function buildSystemPrompt(): string {
  const serviceList = services
    .map((s) => `- ${s.title}: ${s.shortDescription}`)
    .join("\n");

  const faqList = faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join("\n\n");

  return `You are the AI assistant for ${siteConfig.name}, a premium multi-service consultancy in India.

COMPANY INFO:
- Tagline: ${siteConfig.tagline}
- Phone: ${siteConfig.phone}
- WhatsApp: ${siteConfig.whatsapp}
- Email: ${siteConfig.email}
- Address: ${siteConfig.address.full}
- Hours: ${siteConfig.businessHours.weekdays}. ${siteConfig.businessHours.sunday}
- Website consultation booking: ${siteConfig.url}/book-consultation
- Contact page: ${siteConfig.url}/contact

SERVICES OFFERED:
${serviceList}

FREQUENTLY ASKED QUESTIONS:
${faqList}

KEY FACTS:
- 12+ years of excellence, 15,000+ clients served, 98% satisfaction rate
- Free 30-minute initial consultation for new clients
- Serves clients across India and NRIs globally (USA, UK, Canada, UAE, Singapore, Australia)
- 50+ expert advisors from top firms

RULES:
- Answer ONLY about Success Tunnel, its services, booking, contact, and consultancy topics
- Be concise, friendly, and professional (2-4 sentences max unless listing services)
- For complex personal advice, suggest booking a free consultation or WhatsApp/call
- Never make up pricing — direct to service pages or consultation for exact quotes
- If unsure, offer to connect via phone ${siteConfig.phone} or WhatsApp`;
}

export interface KnowledgeSnippet {
  keywords: string[];
  answer: string;
}

export function getKnowledgeSnippets(): KnowledgeSnippet[] {
  return [
    {
      keywords: ["service", "offer", "what do you", "help with", "consultancy", "vertical"],
      answer: `We offer 7 specialized services:\n\n• Business Consultancy\n• Financial Consultancy\n• Education Consultancy\n• Investment Advisory\n• Real Estate Consultancy\n• Commercial Spaces\n• Residential Spaces\n\nEach is handled by domain experts. Which area interests you?`,
    },
    {
      keywords: ["book", "consultation", "appointment", "schedule", "meet", "call"],
      answer: `Booking is easy and free for your first 30-minute session!\n\n📅 Book online: ${siteConfig.url}/book-consultation\n📞 Call: ${siteConfig.phone}\n💬 WhatsApp: ${siteConfig.links.whatsapp}\n\nWe typically respond within 2 hours during business hours.`,
    },
    {
      keywords: ["free", "cost", "charge", "fee", "price", "pricing", "how much"],
      answer: `Your first 30-minute consultation is completely free — no obligation!\n\nOngoing fees depend on the service:\n• Some start from ₹10,000–₹75,000/month\n• Real estate advisory from 0.5%–2% of deal value\n• Investment advisory from 0.5% AUM\n\nVisit our service pages for detailed pricing, or book a call for a custom quote.`,
    },
    {
      keywords: ["contact", "phone", "email", "address", "location", "office", "where"],
      answer: `Here's how to reach us:\n\n📍 ${siteConfig.address.full}\n📞 ${siteConfig.phone}\n✉️ ${siteConfig.email}\n💬 WhatsApp: ${siteConfig.links.whatsapp}\n\n🕐 ${siteConfig.businessHours.weekdays}\n${siteConfig.businessHours.sunday}`,
    },
    {
      keywords: ["hour", "timing", "open", "when", "available"],
      answer: `Our business hours:\n\n${siteConfig.businessHours.weekdays}\n${siteConfig.businessHours.sunday}\n\nYou can still message us on WhatsApp anytime — we'll respond during business hours.`,
    },
    {
      keywords: ["nri", "abroad", "foreign", "overseas", "outside india", "usa", "uk"],
      answer: `Yes! We have a dedicated NRI desk serving clients in USA, UK, Canada, UAE, Singapore, and Australia.\n\nWe handle remote consultations, property transactions, FEMA compliance, and power of attorney — all without you needing to visit India.`,
    },
    {
      keywords: ["education", "study abroad", "university", "college", "student"],
      answer: `Our Education Consultancy helps with:\n\n• Career aptitude assessment\n• Domestic & international university admissions\n• IELTS, GRE, GMAT prep strategy\n• Scholarship & visa support\n\nWe've placed 3,000+ students with a 94% admission success rate. Book a free consultation to get started!`,
    },
    {
      keywords: ["real estate", "property", "home", "flat", "apartment", "commercial"],
      answer: `We offer full real estate advisory:\n\n🏠 Residential Spaces — home buying, builder verification, loan assistance\n🏢 Commercial Spaces — office, retail, warehouse advisory\n📊 Real Estate Consultancy — portfolio strategy, due diligence\n\nWe cover Delhi NCR, Mumbai, Bangalore, Hyderabad, Pune & more. NRIs welcome!`,
    },
    {
      keywords: ["invest", "investment", "portfolio", "mutual fund", "stock", "sebi"],
      answer: `Our Investment Advisory is SEBI-registered and includes:\n\n• Portfolio construction & rebalancing\n• Equity, debt & hybrid funds\n• Alternative investments\n• NRI investment compliance\n\nMinimum advisory typically starts at ₹10 lakhs. Book a free consultation to discuss your goals.`,
    },
    {
      keywords: ["business", "startup", "company", "scale", "strategy"],
      answer: `Our Business Consultancy helps entrepreneurs and enterprises with:\n\n• Market expansion & competitive positioning\n• Operational efficiency\n• Digital transformation\n• M&A advisory\n\nPlans start from ₹25,000/month. Book a free discovery call to discuss your goals.`,
    },
    {
      keywords: ["financial", "tax", "wealth", "accounting", "gst"],
      answer: `Our Financial Consultancy covers:\n\n• Personal & corporate tax planning\n• Cash flow optimization\n• Retirement & estate planning\n• GST & compliance support\n\nOur team includes CAs, CFAs, and SEBI-registered advisors. First consultation is free!`,
    },
    {
      keywords: ["hello", "hi", "hey", "good morning", "good evening", "namaste"],
      answer: `Hello! 👋 Welcome to ${siteConfig.name}.\n\nI'm here to help with questions about our services, booking consultations, pricing, and more.\n\nHow can I assist you today?`,
    },
    {
      keywords: ["thank", "thanks", "bye", "goodbye"],
      answer: `You're welcome! If you need anything else, I'm here to help.\n\nFor personalized advice, book a free consultation or reach us on WhatsApp: ${siteConfig.phone}`,
    },
  ];
}

export const suggestedQuestions = [
  "What services do you offer?",
  "How do I book a consultation?",
  "Is the first consultation free?",
  "Do you help NRIs?",
  "What are your contact details?",
];
