export type UserRole = "admin" | "editor" | "user";
export type EnquiryStatus = "new" | "in_progress" | "resolved" | "closed";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbService {
  id: string;
  slug: string;
  title: string;
  short_description: string | null;
  description: string | null;
  icon: string | null;
  image: string | null;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  pricing: { tier: string; price: string; features: string[] }[];
  faqs: { question: string; answer: string }[];
  related_slugs: string[];
  is_active: boolean;
  sort_order: number;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbBlog {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string | null;
  author_name: string | null;
  author_role: string | null;
  author_image: string | null;
  category: string | null;
  tags: string[];
  image: string | null;
  reading_time: number;
  is_published: boolean;
  published_at: string | null;
  meta_title: string | null;
  meta_description: string | null;
  created_at: string;
  updated_at: string;
}

export interface DbTestimonial {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  content: string;
  rating: number;
  image: string | null;
  service: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface DbFAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  phone: string;
  email: string;
  service: string | null;
  message: string | null;
  status: EnquiryStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConsultationBooking {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferred_date: string;
  preferred_time: string;
  service: string;
  message: string | null;
  status: BookingStatus;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  image: string | null;
  linkedin: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SiteSetting {
  id: string;
  key: string;
  value: Record<string, unknown>;
  updated_at: string;
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
