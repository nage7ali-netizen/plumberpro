export type BadgeVariant = "verified" | "licensed" | "available" | "featured";

export interface Review {
  id: string;
  author: string;
  avatarUrl: string;
  rating: number; // 1-5
  date: string; // ISO date
  comment: string;
  service: string;
}

export interface Plumber {
  id: string;
  slug: string;
  name: string;
  businessName: string;
  photoUrl: string;
  coverPhotoUrl: string;
  city: string;
  state: string;
  zip: string;
  rating: number; // average, e.g. 4.8
  reviewCount: number;
  hourlyRate: number;
  yearsExperience: number;
  responseTime: string; // e.g. "Under 1 hour"
  available: boolean;
  verified: boolean;
  licensed: boolean;
  featured: boolean;
  services: string[];
  bio: string;
  licenseNumber: string;
  serviceAreas: string[];
  portfolio: { imageUrl: string; caption: string }[];
  reviews: Review[];
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  startingPrice: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  billingPeriod: "month";
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatarUrl: string;
  quote: string;
  rating: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  author: string;
  date: string;
  category: string;
  readMinutes: number;
}
