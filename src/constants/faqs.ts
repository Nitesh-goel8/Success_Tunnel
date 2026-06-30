export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqs: FAQ[] = [
  {
    id: "1",
    question: "What services does Success Tunnel offer?",
    answer: "We offer comprehensive consultancy across seven verticals: Business Consultancy, Financial Consultancy, Education Consultancy, Investment Advisory, Real Estate Consultancy, Commercial Spaces, and Residential Spaces. Each service is delivered by domain experts with decades of experience.",
    category: "General",
  },
  {
    id: "2",
    question: "How do I book a consultation?",
    answer: "You can book a free consultation through our website, call us directly at +91 98765 43210, or message us on WhatsApp. We typically respond within 2 hours during business hours.",
    category: "General",
  },
  {
    id: "3",
    question: "Is the initial consultation free?",
    answer: "Yes, we offer a complimentary 30-minute discovery consultation for all new clients. This helps us understand your needs and recommend the most suitable advisory approach.",
    category: "General",
  },
  {
    id: "4",
    question: "Do you serve clients outside India?",
    answer: "Absolutely. We have a dedicated NRI desk serving clients across USA, UK, Canada, UAE, Singapore, and Australia. Our remote consultation and transaction management capabilities ensure seamless service regardless of location.",
    category: "General",
  },
  {
    id: "5",
    question: "What are your fee structures?",
    answer: "Our fees vary by service and engagement scope. We offer transparent pricing with options ranging from fixed-fee projects to retainer-based advisory and performance-linked models. Detailed pricing is available on each service page.",
    category: "Pricing",
  },
  {
    id: "6",
    question: "How do you ensure data confidentiality?",
    answer: "We maintain strict confidentiality protocols including NDAs, encrypted communications, and secure data storage. Our practices comply with ISO 27001 standards and applicable data protection regulations.",
    category: "General",
  },
  {
    id: "7",
    question: "Can I engage multiple services simultaneously?",
    answer: "Yes, many clients benefit from our integrated approach. For example, a business owner might engage business consultancy alongside financial planning and commercial real estate advisory. We offer bundled packages with preferential pricing.",
    category: "Services",
  },
  {
    id: "8",
    question: "What is your client satisfaction rate?",
    answer: "We maintain a 98% client satisfaction rate based on post-engagement surveys. Over 70% of our new clients come through referrals from existing clients, which speaks to the quality of our advisory.",
    category: "General",
  },
];
