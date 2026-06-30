export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  image: string;
  service: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Vikram Singh",
    role: "CEO",
    company: "TechVenture Solutions",
    content: "Success Tunnel transformed our business strategy. Their insights helped us achieve 3x revenue growth in just 18 months. Truly world-class advisory.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    service: "Business Consultancy",
  },
  {
    id: "2",
    name: "Ananya Patel",
    role: "Parent",
    company: "Mumbai",
    content: "They guided my daughter to MIT with a full scholarship. Their education team is exceptional — patient, knowledgeable, and genuinely caring.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    service: "Education Consultancy",
  },
  {
    id: "3",
    name: "Rahul Khanna",
    role: "Investor",
    company: "Khanna Holdings",
    content: "My portfolio has consistently outperformed benchmarks since partnering with Success Tunnel. Their investment advisory is institutional-grade.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
    service: "Investment Advisory",
  },
  {
    id: "4",
    name: "Meera Iyer",
    role: "NRI",
    company: "San Francisco, USA",
    content: "As an NRI, buying property in India seemed daunting. Success Tunnel handled everything remotely — from shortlisting to registration. Flawless experience.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    service: "Residential Spaces",
  },
  {
    id: "5",
    name: "Deepak Agarwal",
    role: "CFO",
    company: "Agarwal Industries",
    content: "Their financial consultancy saved us ₹2 crore in tax optimization alone. The ROI on their advisory fee was immediate and substantial.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    service: "Financial Consultancy",
  },
  {
    id: "6",
    name: "Kavita Menon",
    role: "Entrepreneur",
    company: "GreenLeaf Organics",
    content: "From finding the perfect retail location to negotiating lease terms, their commercial spaces team delivered beyond expectations.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    service: "Commercial Spaces",
  },
];

export const caseStudies = [
  {
    title: "Tech Startup Scale-Up",
    category: "Business Consultancy",
    result: "300% Revenue Growth",
    description: "Helped a Series A startup restructure operations and enter 3 new markets within 12 months.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    title: "NRI Property Portfolio",
    category: "Real Estate",
    result: "₹12 Cr Portfolio Built",
    description: "Built a diversified real estate portfolio across 4 cities for an NRI client with 8.5% average yield.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
  },
  {
    title: "Ivy League Placement",
    category: "Education",
    result: "100% Admission Success",
    description: "Placed 15 students from a single cohort into top-20 global universities with $2M+ in scholarships.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  },
];
