import { QuestionnairePage } from "../questionnaire-types";

/**
 * SaaS Questionnaire Pages
 * Estimated completion time: 12-18 minutes
 *
 * Structure:
 * Part 1: Your Company (3 pages)
 * Part 2: Your Product (2 pages)
 * Part 3: Pricing & Features (2 pages)
 * Part 4: Website Design (3 pages)
 * Part 5: Marketing & Social (1 page)
 * Part 6: Project Details (4 pages)
 */

export const saasPages: QuestionnairePage[] = [
  // Part 1: Your Company
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Let's start with your contact details",
    section: "contactInfo",
    part: 1,
    partTitle: "Your Company",
  },
  {
    id: "saas-about",
    title: "About Your Company",
    description: "Tell us about your company and product",
    section: "saasAbout",
    part: 1,
    partTitle: "Your Company",
  },
  {
    id: "saas-goals",
    title: "Goals & Objectives",
    description: "What do you want your website to achieve?",
    section: "saasGoals",
    part: 1,
    partTitle: "Your Company",
  },

  // Part 2: Your Product
  {
    id: "saas-product",
    title: "Your Product",
    description: "Tell us about your software product",
    section: "saasProduct",
    part: 2,
    partTitle: "Your Product",
  },
  {
    id: "saas-pricing",
    title: "Pricing & Plans",
    description: "How do you price your product?",
    section: "saasPricing",
    part: 2,
    partTitle: "Your Product",
  },
  {
    id: "saas-features",
    title: "Product Features",
    description: "Technical features and integrations",
    section: "saasFeatures",
    part: 2,
    partTitle: "Your Product",
  },

  // Part 3: Website Design
  {
    id: "branding",
    title: "Branding",
    description: "Your company's visual identity",
    section: "branding",
    part: 3,
    partTitle: "Website Design",
  },
  {
    id: "design-style",
    title: "Design Style",
    description: "What look and feel do you want?",
    section: "designStyle",
    part: 3,
    partTitle: "Website Design",
  },
  {
    id: "saas-homepage",
    title: "Homepage",
    description: "Your main landing page layout",
    section: "saasHomepage",
    part: 3,
    partTitle: "Website Design",
  },
  {
    id: "saas-pages",
    title: "Website Pages",
    description: "What pages do you need?",
    section: "saasPages",
    part: 3,
    partTitle: "Website Design",
  },

  // Part 4: Marketing & Social
  {
    id: "social-media",
    title: "Social Media",
    description: "Your social presence",
    section: "socialMedia",
    part: 4,
    partTitle: "Marketing & Social",
  },

  // Part 5: Project Details
  {
    id: "timeline",
    title: "Timeline",
    description: "When do you want to launch?",
    section: "timeline",
    part: 5,
    partTitle: "Project Details",
  },
  {
    id: "project-process",
    title: "Project Process",
    description: "How should we work together?",
    section: "projectProcess",
    part: 5,
    partTitle: "Project Details",
  },
  {
    id: "domain",
    title: "Domain",
    description: "Your website address",
    section: "domain",
    part: 5,
    partTitle: "Project Details",
  },
  {
    id: "final-questions",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 5,
    partTitle: "Project Details",
  },
];

export const saasTotalParts = 5;
