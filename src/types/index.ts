export interface Tool {
  id: string;
  name: string;
  slug: string;
  website: string;
  logo: string;
  shortDescription: string;
  longDescription: string;
  category: Category;
  subCategory: string;
  openSource: boolean;
  pricing: "Free" | "Freemium" | "Paid" | "Open Source" | "Enterprise";
  pricingDetails: string;
  mcpSupport: boolean | "Native" | "Limited" | "Via Gateway";
  tags: string[];
  bestFor: string[];
  pros: string[];
  cons: string[];
  useCases: string[];
  alternatives: string[];
  featured?: boolean;
  sponsored?: boolean;
  affiliateUrl?: string;
}

export type Category =
  | "frameworks"
  | "search"
  | "mcp"
  | "integrations"
  | "workflows"
  | "vector-databases"
  | "browser-automation"
  | "code-execution"
  | "data"
  | "observability"
  | "auth"
  | "infrastructure";

export interface CategoryInfo {
  slug: Category;
  name: string;
  description: string;
  icon: string;
}

export interface UseCase {
  slug: string;
  name: string;
  description: string;
  icon: string;
  recommendedTools: string[];
}

export interface RecommendationQuestion {
  id: string;
  question: string;
  options: { value: string; label: string; description?: string }[];
}

export interface RecommendationResult {
  topTools: string[];
  recommendedStack: { role: string; tool: string; reason: string }[];
  whyMatch: string;
}

export interface ComparisonData {
  slug: string;
  title: string;
  toolA: string;
  toolB: string;
  features: { feature: string; toolA: string; toolB: string }[];
  conclusion: string;
}

export interface SEOPage {
  slug: string;
  title: string;
  description: string;
  h1: string;
  category?: Category;
  useCase?: string;
  filterTag?: string;
  tools: string[];
  intro: string;
  faqs: { q: string; a: string }[];
}
