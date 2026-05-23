export interface Track {
  id: string;
  name: string;
  description: string;
  duration: string;
  thrillLevel: 1 | 2 | 3 | 4 | 5; // 1-5 levels of excitement
  difficulty: "Mudah" | "Sedang" | "Menantang" | "Ekstrem";
  bestFor: string;
  image: string;
  highlights: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  price: number;
  priceUnit: string;
  description: string;
  features: string[];
  badge?: string;
  glowColor: "green" | "orange" | "soil";
  isBestAdventure?: boolean;
}

export interface Facility {
  id: string;
  name: string;
  description: string;
  iconName: string; // Lucide icon name mapping
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarSeed: string;
  rating: number;
  trackUsed: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  tag: "sawah" | "sungai" | "hutan" | "briefing" | "sunset" | "kantin" | "all";
  image: string;
  description: string;
}
