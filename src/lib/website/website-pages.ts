import { QuestionnairePage } from "../questionnaire-pages";

export const websitePages: QuestionnairePage[] = [
  // Part 1: About You & Your Project
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Tell us how to reach you",
    section: "contactInfo",
    part: 1,
    partTitle: "About You",
  },
  {
    id: "website-about",
    title: "About Your Website",
    description: "Tell us about your business and website needs",
    section: "websiteAbout",
    part: 1,
    partTitle: "About You",
  },
  {
    id: "website-goals",
    title: "Website Goals",
    description: "What do you want to achieve with your website?",
    section: "websiteGoals",
    part: 1,
    partTitle: "About You",
  },

  // Part 2: Design & Branding
  {
    id: "branding",
    title: "Branding",
    description: "Tell us about your brand identity",
    section: "branding",
    part: 2,
    partTitle: "Design & Branding",
  },
  {
    id: "design-style",
    title: "Design Style",
    description: "What visual style do you prefer?",
    section: "designStyle",
    part: 2,
    partTitle: "Design & Branding",
  },

  // Part 3: Content & Features
  {
    id: "website-pages",
    title: "Website Pages",
    description: "What pages do you need on your website?",
    section: "websitePages",
    part: 3,
    partTitle: "Content & Features",
  },
  {
    id: "website-features",
    title: "Website Features",
    description: "What functionality do you need?",
    section: "websiteFeatures",
    part: 3,
    partTitle: "Content & Features",
  },
  {
    id: "social-media",
    title: "Social Media",
    description: "Tell us about your social media presence",
    section: "socialMedia",
    part: 3,
    partTitle: "Content & Features",
  },

  // Part 4: Project Details
  {
    id: "timeline",
    title: "Timeline & Budget",
    description: "When do you need your website?",
    section: "timeline",
    part: 4,
    partTitle: "Project Details",
  },
  {
    id: "domain",
    title: "Domain & Hosting",
    description: "Tell us about your domain and hosting setup",
    section: "domain",
    part: 4,
    partTitle: "Project Details",
  },
  {
    id: "project-process",
    title: "Project Process",
    description: "How would you like to work together?",
    section: "projectProcess",
    part: 4,
    partTitle: "Project Details",
  },
  {
    id: "final-questions",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 4,
    partTitle: "Project Details",
  },
];

export const websiteTotalParts = 4;
