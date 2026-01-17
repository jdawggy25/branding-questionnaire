// Questionnaire page definitions
// Each page has a title, description, and the form section key it maps to

export interface QuestionnairePage {
  id: string;
  title: string;
  description: string;
  section: string; // Key in the form data
  part: number;
  partTitle: string;
}

export const questionnairePages: QuestionnairePage[] = [
  // PART 1: YOUR BUSINESS
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Let's start with your basic contact details so we can reach you.",
    section: "contactInfo",
    part: 1,
    partTitle: "Your Business",
  },
  {
    id: "about-business",
    title: "About Your Business",
    description: "Tell us about your business background and current situation.",
    section: "aboutBusiness",
    part: 1,
    partTitle: "Your Business",
  },
  {
    id: "business-model",
    title: "Business Model & Strategy",
    description: "Help us understand your customers and competitive positioning.",
    section: "businessModel",
    part: 1,
    partTitle: "Your Business",
  },
  {
    id: "goals",
    title: "Goals & Objectives",
    description: "What do you want to achieve with your new online store?",
    section: "goals",
    part: 1,
    partTitle: "Your Business",
  },

  // PART 2: YOUR PRODUCTS & SERVICES
  {
    id: "product-types",
    title: "Product Types",
    description: "What types of products or services do you sell?",
    section: "productTypes",
    part: 2,
    partTitle: "Products & Services",
  },
  {
    id: "product-inventory",
    title: "Product Inventory",
    description: "Tell us about your product catalog and variations.",
    section: "productInventory",
    part: 2,
    partTitle: "Products & Services",
  },
  {
    id: "inventory-management",
    title: "Inventory Management",
    description: "How do you track and manage your inventory?",
    section: "inventoryManagement",
    part: 2,
    partTitle: "Products & Services",
  },
  {
    id: "product-content",
    title: "Product Information & Content",
    description: "What product assets and information do you have ready?",
    section: "productContent",
    part: 2,
    partTitle: "Products & Services",
  },
  {
    id: "special-product-features",
    title: "Special Product Features",
    description: "Do you need any special product features?",
    section: "specialProductFeatures",
    part: 2,
    partTitle: "Products & Services",
  },

  // PART 3: PRICING & PAYMENTS
  {
    id: "pricing-structure",
    title: "Pricing Structure",
    description: "Tell us about your pricing strategy.",
    section: "pricingStructure",
    part: 3,
    partTitle: "Pricing & Payments",
  },
  {
    id: "discounts",
    title: "Discounts & Promotions",
    description: "What discount and promotion options do you need?",
    section: "discounts",
    part: 3,
    partTitle: "Pricing & Payments",
  },
  {
    id: "payment-methods",
    title: "Payment Methods",
    description: "How do you want to accept payments?",
    section: "paymentMethods",
    part: 3,
    partTitle: "Pricing & Payments",
  },
  {
    id: "currency-taxes",
    title: "Currency & Taxes",
    description: "Currency options and tax requirements.",
    section: "currency",
    part: 3,
    partTitle: "Pricing & Payments",
  },

  // PART 4: SHIPPING & FULFILLMENT
  {
    id: "shipping-locations",
    title: "Shipping Locations",
    description: "Where do you ship from and to?",
    section: "shippingLocations",
    part: 4,
    partTitle: "Shipping & Fulfillment",
  },
  {
    id: "shipping-methods",
    title: "Shipping Methods & Rates",
    description: "How do you want to handle shipping rates?",
    section: "shippingMethods",
    part: 4,
    partTitle: "Shipping & Fulfillment",
  },
  {
    id: "fulfillment-returns",
    title: "Fulfillment & Returns",
    description: "How do you fulfill orders and handle returns?",
    section: "fulfillment",
    part: 4,
    partTitle: "Shipping & Fulfillment",
  },

  // PART 5: CUSTOMER EXPERIENCE
  {
    id: "customer-accounts",
    title: "Customer Accounts",
    description: "How should customer accounts work on your store?",
    section: "customerAccounts",
    part: 5,
    partTitle: "Customer Experience",
  },
  {
    id: "reviews-communication",
    title: "Reviews & Communication",
    description: "Reviews, ratings, and customer communication preferences.",
    section: "reviews",
    part: 5,
    partTitle: "Customer Experience",
  },
  {
    id: "loyalty-referrals",
    title: "Loyalty & Referrals",
    description: "Do you want loyalty or referral programs?",
    section: "loyalty",
    part: 5,
    partTitle: "Customer Experience",
  },

  // PART 6: DESIGN & BRANDING
  {
    id: "branding",
    title: "Branding",
    description: "Tell us about your current brand assets.",
    section: "branding",
    part: 6,
    partTitle: "Design & Branding",
  },
  {
    id: "design-style",
    title: "Design Style & Preferences",
    description: "What visual style are you looking for?",
    section: "designStyle",
    part: 6,
    partTitle: "Design & Branding",
  },
  {
    id: "homepage-mobile",
    title: "Homepage & Mobile",
    description: "Homepage elements and mobile experience priorities.",
    section: "homepage",
    part: 6,
    partTitle: "Design & Branding",
  },

  // PART 7: WEBSITE PAGES & CONTENT
  {
    id: "pages-content",
    title: "Pages & Content",
    description: "What pages do you need and what content is ready?",
    section: "essentialPages",
    part: 7,
    partTitle: "Pages & Content",
  },

  // PART 8: MARKETING & GROWTH
  {
    id: "email-marketing",
    title: "Email Marketing",
    description: "Email collection and marketing automation needs.",
    section: "emailMarketing",
    part: 8,
    partTitle: "Marketing & Growth",
  },
  {
    id: "social-seo",
    title: "Social Media & SEO",
    description: "Social media integration and search optimization.",
    section: "socialMedia",
    part: 8,
    partTitle: "Marketing & Growth",
  },

  // PART 9: INTEGRATIONS & TOOLS
  {
    id: "integrations",
    title: "Integrations & Tools",
    description: "What business tools and integrations do you need?",
    section: "businessTools",
    part: 9,
    partTitle: "Integrations & Tools",
  },

  // PART 10: LEGAL & COMPLIANCE
  {
    id: "legal-compliance",
    title: "Legal & Compliance",
    description: "Business registration and compliance requirements.",
    section: "businessRegistration",
    part: 10,
    partTitle: "Legal & Compliance",
  },

  // PART 11: TIMELINE, BUDGET & PROCESS
  {
    id: "timeline-budget",
    title: "Timeline & Budget",
    description: "When do you need to launch and what's your budget?",
    section: "timeline",
    part: 11,
    partTitle: "Timeline & Budget",
  },
  {
    id: "project-process",
    title: "Project Process",
    description: "How do you want to work together?",
    section: "projectProcess",
    part: 11,
    partTitle: "Timeline & Budget",
  },

  // PART 12: FINAL DETAILS
  {
    id: "domain-hosting",
    title: "Domain & Hosting",
    description: "Domain name and hosting details.",
    section: "domain",
    part: 12,
    partTitle: "Final Details",
  },
  {
    id: "final-questions",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 12,
    partTitle: "Final Details",
  },
];

export const totalPages = questionnairePages.length;
