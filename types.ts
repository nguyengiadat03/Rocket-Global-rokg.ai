// FIX: Import `ReactNode` to resolve `Cannot find namespace 'React'` errors below.
import type { ReactNode } from 'react';

export interface NavLink {
  href: string;
  label: string;
}

export interface EcosystemMember {
  name: string;
  description: string;
  logoUrl: string;
}

export interface Benefit {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Product {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface Solution {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface SolutionCategory {
  categoryTitle: string;
  solutions: Solution[];
}

export interface TimelineStep {
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  logoUrl: string;
  avatarUrl: string;
}

export interface PricingTier {
  name: string;
  price: string;
  pricePeriod: string;
  description: string;
  features: string[];
  isFeatured: boolean;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}
