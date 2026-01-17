// Shared questionnaire type definitions

export type WebsiteType = "ecommerce" | "portfolio" | "blog" | "saas" | "website" | "branding";

// Extended to include both legacy types and new website types
export type QuestionnaireType = "full" | "short" | WebsiteType;

export interface QuestionnairePage {
  id: string;
  title: string;
  description: string;
  section: string; // Key in the form data
  part: number;
  partTitle: string;
}

export interface QuestionnaireConfig {
  type: WebsiteType;
  label: string;
  description: string;
  estimatedTime: string;
  icon: string; // Lucide icon name
}

export const questionnaireConfigs: Record<WebsiteType, QuestionnaireConfig> = {
  ecommerce: {
    type: "ecommerce",
    label: "E-Commerce",
    description: "Online stores selling products or services",
    estimatedTime: "25-30 min",
    icon: "ShoppingCart",
  },
  portfolio: {
    type: "portfolio",
    label: "Portfolio",
    description: "Showcase your creative work and attract clients",
    estimatedTime: "10-15 min",
    icon: "Image",
  },
  blog: {
    type: "blog",
    label: "Blog",
    description: "Content-focused sites for writers and publishers",
    estimatedTime: "8-12 min",
    icon: "FileText",
  },
  saas: {
    type: "saas",
    label: "SaaS",
    description: "Software products and digital services",
    estimatedTime: "12-18 min",
    icon: "Cloud",
  },
  website: {
    type: "website",
    label: "Website",
    description: "General business or personal websites",
    estimatedTime: "10-12 min",
    icon: "Globe",
  },
  branding: {
    type: "branding",
    label: "Branding",
    description: "Brand identity, logo design, and visual guidelines",
    estimatedTime: "15-20 min",
    icon: "Palette",
  },
};

export const websiteTypes: WebsiteType[] = ["website", "ecommerce", "portfolio", "blog", "saas", "branding"];
