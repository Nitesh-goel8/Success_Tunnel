export interface ServiceItem {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  pricing: { tier: string; price: string; features: string[] }[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
}

export const services: ServiceItem[] = [
  {
    slug: "business-consultancy",
    title: "Business Consultancy",
    shortDescription:
      "Strategic guidance to scale operations, optimize processes, and accelerate sustainable growth.",
    description:
      "Our business consultancy practice partners with entrepreneurs and enterprises to unlock operational excellence. From market entry strategies to organizational transformation, we deliver actionable roadmaps backed by data-driven insights and decades of cross-industry expertise.",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1200&q=80",
    benefits: [
      "Market expansion & competitive positioning",
      "Operational efficiency & cost optimization",
      "Digital transformation roadmaps",
      "Leadership & organizational development",
      "M&A advisory & due diligence support",
    ],
    process: [
      { step: 1, title: "Discovery", description: "Deep-dive assessment of your business landscape, challenges, and growth objectives." },
      { step: 2, title: "Strategy", description: "Custom strategic framework aligned with your vision and market realities." },
      { step: 3, title: "Implementation", description: "Hands-on execution support with measurable milestones and KPIs." },
      { step: 4, title: "Optimization", description: "Continuous monitoring and refinement for sustained competitive advantage." },
    ],
    pricing: [
      { tier: "Starter", price: "₹25,000/mo", features: ["Monthly strategy sessions", "Business health audit", "Email support", "Quarterly reports"] },
      { tier: "Growth", price: "₹75,000/mo", features: ["Bi-weekly consultations", "Full operational review", "Priority support", "Team workshops"] },
      { tier: "Enterprise", price: "Custom", features: ["Dedicated consultant", "On-site engagements", "Board advisory", "24/7 support"] },
    ],
    faqs: [
      { question: "What industries do you serve?", answer: "We serve clients across technology, manufacturing, retail, healthcare, hospitality, and professional services sectors." },
      { question: "How long does a typical engagement last?", answer: "Engagements range from 3-month sprint projects to 12+ month transformation partnerships depending on scope." },
    ],
    relatedSlugs: ["financial-consultancy", "investment-advisory"],
  },
  {
    slug: "financial-consultancy",
    title: "Financial Consultancy",
    shortDescription:
      "Expert financial planning, tax optimization, and wealth management strategies for individuals and businesses.",
    description:
      "Navigate complex financial landscapes with confidence. Our certified financial consultants provide comprehensive planning services including tax optimization, cash flow management, debt restructuring, and long-term wealth preservation strategies tailored to your unique financial goals.",
    icon: "TrendingUp",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80",
    benefits: [
      "Personal & corporate tax planning",
      "Cash flow optimization",
      "Debt restructuring & refinancing",
      "Retirement & estate planning",
      "Risk assessment & insurance advisory",
    ],
    process: [
      { step: 1, title: "Financial Audit", description: "Comprehensive review of your current financial position and obligations." },
      { step: 2, title: "Goal Mapping", description: "Define short and long-term financial objectives with clear timelines." },
      { step: 3, title: "Strategy Design", description: "Custom financial plan with tax-efficient structures and investment allocation." },
      { step: 4, title: "Review & Adjust", description: "Quarterly reviews ensuring your plan adapts to life and market changes." },
    ],
    pricing: [
      { tier: "Individual", price: "₹15,000", features: ["Financial health check", "Tax planning session", "Investment review", "Annual report"] },
      { tier: "Business", price: "₹50,000/mo", features: ["CFO advisory", "Cash flow management", "Compliance support", "Board reporting"] },
      { tier: "Premium", price: "Custom", features: ["Family office services", "Cross-border planning", "Trust structures", "Dedicated advisor"] },
    ],
    faqs: [
      { question: "Are your advisors certified?", answer: "Yes, our team includes CAs, CFAs, and SEBI-registered investment advisors with 15+ years of experience." },
      { question: "Do you handle GST and compliance?", answer: "Absolutely. We provide end-to-end GST filing, TDS compliance, and regulatory advisory services." },
    ],
    relatedSlugs: ["investment-advisory", "business-consultancy"],
  },
  {
    slug: "education-consultancy",
    title: "Education Consultancy",
    shortDescription:
      "Personalized academic counseling for domestic and international education pathways.",
    description:
      "Empowering students and parents with expert guidance through every stage of the educational journey. From school admissions and career counseling to university applications and study abroad programs, we ensure informed decisions that shape successful futures.",
    icon: "GraduationCap",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
    benefits: [
      "Career aptitude assessment & counseling",
      "Domestic & international university admissions",
      "Scholarship & financial aid guidance",
      "Test preparation strategy (IELTS, GRE, GMAT)",
      "Visa & documentation support",
    ],
    process: [
      { step: 1, title: "Assessment", description: "Psychometric testing and career aptitude evaluation to identify best-fit paths." },
      { step: 2, title: "Shortlisting", description: "Curated list of institutions and programs matching your profile and aspirations." },
      { step: 3, title: "Application", description: "End-to-end application support including essays, SOPs, and recommendations." },
      { step: 4, title: "Transition", description: "Pre-departure briefing, accommodation assistance, and ongoing mentorship." },
    ],
    pricing: [
      { tier: "Basic", price: "₹10,000", features: ["Career counseling session", "University shortlisting", "Application guidance", "Email support"] },
      { tier: "Premium", price: "₹35,000", features: ["Full application management", "SOP & essay editing", "Interview prep", "Scholarship search"] },
      { tier: "Platinum", price: "₹75,000", features: ["Dedicated counselor", "Visa processing", "Pre-departure support", "Alumni network access"] },
    ],
    faqs: [
      { question: "Which countries do you cover?", answer: "We specialize in USA, UK, Canada, Australia, Germany, Singapore, and top Indian institutions." },
      { question: "What is your success rate?", answer: "We maintain a 94% admission success rate across our partner institutions over the past 5 years." },
    ],
    relatedSlugs: ["business-consultancy", "financial-consultancy"],
  },
  {
    slug: "investment-advisory",
    title: "Investment Advisory",
    shortDescription:
      "SEBI-compliant investment strategies across equities, mutual funds, real estate, and alternative assets.",
    description:
      "Build and preserve wealth with institutional-grade investment advisory. Our SEBI-registered advisors craft diversified portfolios aligned with your risk profile, time horizon, and financial objectives — from equity markets to structured products and alternative investments.",
    icon: "LineChart",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&q=80",
    benefits: [
      "Portfolio construction & rebalancing",
      "Equity, debt & hybrid fund advisory",
      "Alternative investment opportunities",
      "NRI investment compliance",
      "Regular performance reporting",
    ],
    process: [
      { step: 1, title: "Risk Profiling", description: "Detailed assessment of risk tolerance, investment horizon, and liquidity needs." },
      { step: 2, title: "Asset Allocation", description: "Strategic allocation across asset classes optimized for your goals." },
      { step: 3, title: "Execution", description: "Seamless investment execution with transparent fee structures." },
      { step: 4, title: "Monitoring", description: "Monthly portfolio reviews with rebalancing recommendations." },
    ],
    pricing: [
      { tier: "Essential", price: "0.5% AUM", features: ["Portfolio review", "Quarterly rebalancing", "Market insights", "Digital dashboard"] },
      { tier: "Professional", price: "1% AUM", features: ["Active management", "Monthly reviews", "Tax-loss harvesting", "Direct access"] },
      { tier: "Private", price: "Custom", features: ["Bespoke strategies", "Alternative access", "Family governance", "Concierge service"] },
    ],
    faqs: [
      { question: "What is the minimum investment?", answer: "Our advisory services begin at ₹10 lakhs for individual portfolios and ₹50 lakhs for institutional clients." },
      { question: "Are you SEBI registered?", answer: "Yes, we are a SEBI-registered Investment Advisor (RIA) operating under full regulatory compliance." },
    ],
    relatedSlugs: ["financial-consultancy", "real-estate-consultancy"],
  },
  {
    slug: "real-estate-consultancy",
    title: "Real Estate Consultancy",
    shortDescription:
      "End-to-end real estate advisory for acquisitions, investments, and portfolio optimization.",
    description:
      "Make informed real estate decisions with our comprehensive advisory services. From market analysis and property valuation to transaction management and portfolio strategy, we guide investors, developers, and end-users through India's dynamic real estate landscape.",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1200&q=80",
    benefits: [
      "Market research & feasibility studies",
      "Property valuation & due diligence",
      "Investment yield analysis",
      "Legal & regulatory compliance",
      "Portfolio diversification strategy",
    ],
    process: [
      { step: 1, title: "Requirement Analysis", description: "Understanding your investment criteria, budget, and timeline." },
      { step: 2, title: "Market Scan", description: "Comprehensive market analysis identifying optimal opportunities." },
      { step: 3, title: "Due Diligence", description: "Legal, financial, and technical verification of shortlisted properties." },
      { step: 4, title: "Transaction", description: "Negotiation support, documentation, and seamless closure." },
    ],
    pricing: [
      { tier: "Advisory", price: "1% of deal", features: ["Market report", "Property shortlisting", "Site visits", "Negotiation support"] },
      { tier: "Full Service", price: "2% of deal", features: ["End-to-end management", "Legal verification", "Loan assistance", "Post-sale support"] },
      { tier: "Institutional", price: "Custom", features: ["Portfolio strategy", "Bulk acquisitions", "REIT advisory", "Dedicated team"] },
    ],
    faqs: [
      { question: "Which cities do you cover?", answer: "We operate across Delhi NCR, Mumbai, Bangalore, Hyderabad, Pune, Chennai, and emerging tier-2 markets." },
      { question: "Do you assist NRIs?", answer: "Yes, we have a dedicated NRI desk handling FEMA compliance, power of attorney, and remote transaction management." },
    ],
    relatedSlugs: ["commercial-spaces", "residential-spaces"],
  },
  {
    slug: "commercial-spaces",
    title: "Commercial Spaces",
    shortDescription:
      "Strategic advisory for office, retail, warehouse, and industrial property acquisitions.",
    description:
      "Optimize your commercial real estate portfolio with expert guidance on office spaces, retail outlets, warehouses, and industrial properties. We analyze location dynamics, rental yields, and capital appreciation potential to secure spaces that drive business growth.",
    icon: "Store",
    image: "https://images.unsplash.com/photo-1486406146928-c627a92ad1ab?w=1200&q=80",
    benefits: [
      "Office & co-working space advisory",
      "Retail location analysis",
      "Warehouse & logistics optimization",
      "Lease vs. buy analysis",
      "Fit-out & space planning guidance",
    ],
    process: [
      { step: 1, title: "Space Planning", description: "Analyze your operational needs and future growth projections." },
      { step: 2, title: "Location Strategy", description: "Identify micro-markets with optimal connectivity and demographics." },
      { step: 3, title: "Financial Modeling", description: "ROI analysis comparing lease, purchase, and build options." },
      { step: 4, title: "Acquisition", description: "Negotiate terms and manage the complete transaction lifecycle." },
    ],
    pricing: [
      { tier: "Lease Advisory", price: "₹50,000", features: ["Requirement analysis", "Property shortlisting", "Site visits", "Lease negotiation"] },
      { tier: "Purchase Advisory", price: "1.5% of deal", features: ["Market analysis", "Due diligence", "Financial modeling", "Transaction support"] },
      { tier: "Portfolio", price: "Custom", features: ["Multi-location strategy", "Asset management", "Disposition planning", "Dedicated RM"] },
    ],
    faqs: [
      { question: "Can you help with pre-leased properties?", answer: "Yes, we specialize in pre-leased commercial assets offering stable rental yields from 7-9%." },
      { question: "Do you handle SEZ properties?", answer: "Absolutely. We advise on SEZ, IT park, and industrial corridor investments with full compliance support." },
    ],
    relatedSlugs: ["real-estate-consultancy", "residential-spaces"],
  },
  {
    slug: "residential-spaces",
    title: "Residential Spaces",
    shortDescription:
      "Personalized home buying advisory for apartments, villas, plots, and luxury residences.",
    description:
      "Find your perfect home with confidence. Our residential advisory team guides home buyers through every step — from identifying the right neighborhood and builder to negotiating the best price and managing documentation. Whether it's a first home or a luxury investment, we're with you.",
    icon: "Home",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    benefits: [
      "Neighborhood & lifestyle matching",
      "Builder reputation & RERA verification",
      "Price negotiation & deal structuring",
      "Home loan & subsidy assistance",
      "Interior & Vastu consultation",
    ],
    process: [
      { step: 1, title: "Needs Assessment", description: "Understand your lifestyle, budget, and must-have features." },
      { step: 2, title: "Property Curation", description: "Handpicked properties from verified builders and resale markets." },
      { step: 3, title: "Evaluation", description: "Technical inspection, legal verification, and fair price assessment." },
      { step: 4, title: "Homecoming", description: "Registration, possession, and post-move support services." },
    ],
    pricing: [
      { tier: "Home Search", price: "₹25,000", features: ["Needs assessment", "Property curation", "Site visits", "Basic negotiation"] },
      { tier: "Premium Buy", price: "0.5% of deal", features: ["Full due diligence", "Legal verification", "Loan assistance", "Registration support"] },
      { tier: "Luxury", price: "Custom", features: ["Bespoke search", "Architect consultation", "Interior planning", "Concierge service"] },
    ],
    faqs: [
      { question: "Do you charge the buyer or seller?", answer: "Our advisory fee is paid by the buyer. We maintain complete transparency with no hidden commissions from builders." },
      { question: "Can you help with resale properties?", answer: "Yes, we handle both new launches and verified resale properties with full title due diligence." },
    ],
    relatedSlugs: ["real-estate-consultancy", "commercial-spaces"],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return services.filter((s) => slugs.includes(s.slug));
}
