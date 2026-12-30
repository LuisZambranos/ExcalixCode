export type ProjectCategory = 'sistema' | 'corporativo' | 'app';

export interface SiteConfig {
  brandName: string;
  brandHighlight: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  defaultWhatsappMessage: string;
  location: string;
  coverage: string;
  heroHook: string;
  paymentTerms: string;
  responseTime: string;
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
  };
}

export interface ProjectItem {
  id: string;
  order: number;
  visible: boolean;
  featuredInHero: boolean;
  title: string;
  category: string;
  categoryType: ProjectCategory;
  challenge: string;
  solution: string;
  impact: string[];
  tech: string[];
  gradient: string;
  link: string;
  displayUrl: string;
  desktopImage: string;
  mobileImage?: string;
}

export interface PricingPlan {
  id: string;
  order: number;
  visible: boolean;
  name: string;
  tagline: string;
  deliveryTime: string;
  priceLabel: string;
  priceFrom: string;
  priceNote?: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
  whatsappMessage: string;
}

export interface FaqItem {
  id: string;
  order: number;
  visible: boolean;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  order: number;
  visible: boolean;
  author: string;
  role: string;
  business: string;
  quote: string;
  rating: number;
  date?: string;
  project?: string;
}
