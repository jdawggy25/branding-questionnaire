// Portfolio questionnaire page definitions
// Streamlined questionnaire for creative professionals showcasing their work

import { QuestionnairePage } from "../questionnaire-types";

export const portfolioPages: QuestionnairePage[] = [
  // PART 1: ABOUT YOU
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Let's start with your basic contact details so we can reach you.",
    section: "contactInfo",
    part: 1,
    partTitle: "About You",
  },
  {
    id: "about-business",
    title: "About Your Work",
    description: "Tell us about yourself and the creative work you do.",
    section: "portfolioAbout",
    part: 1,
    partTitle: "About You",
  },
  {
    id: "goals",
    title: "Goals & Objectives",
    description: "What do you want to achieve with your portfolio website?",
    section: "portfolioGoals",
    part: 1,
    partTitle: "About You",
  },

  // PART 2: YOUR WORK
  {
    id: "portfolio-work",
    title: "Your Work",
    description: "Tell us about the projects you want to showcase.",
    section: "portfolioWork",
    part: 2,
    partTitle: "Your Work",
  },
  {
    id: "testimonials",
    title: "Testimonials & Reviews",
    description: "Do you have client testimonials or reviews to display?",
    section: "portfolioTestimonials",
    part: 2,
    partTitle: "Your Work",
  },

  // PART 3: DESIGN & BRANDING
  {
    id: "branding",
    title: "Branding",
    description: "Tell us about your current brand assets.",
    section: "branding",
    part: 3,
    partTitle: "Design & Branding",
  },
  {
    id: "design-style",
    title: "Design Style & Preferences",
    description: "What visual style are you looking for?",
    section: "designStyle",
    part: 3,
    partTitle: "Design & Branding",
  },
  {
    id: "homepage",
    title: "Homepage & Layout",
    description: "What elements should be on your homepage?",
    section: "portfolioHomepage",
    part: 3,
    partTitle: "Design & Branding",
  },

  // PART 4: PAGES & CONTENT
  {
    id: "pages-content",
    title: "Pages & Content",
    description: "What pages do you need for your portfolio?",
    section: "portfolioPages",
    part: 4,
    partTitle: "Pages & Content",
  },

  // PART 5: MARKETING
  {
    id: "email-marketing",
    title: "Contact & Newsletter",
    description: "How should visitors contact you or subscribe?",
    section: "portfolioContact",
    part: 5,
    partTitle: "Marketing",
  },
  {
    id: "social-seo",
    title: "Social Media & SEO",
    description: "Social media integration and search optimization.",
    section: "socialMedia",
    part: 5,
    partTitle: "Marketing",
  },

  // PART 6: TIMELINE & BUDGET
  {
    id: "timeline-budget",
    title: "Timeline & Budget",
    description: "When do you need to launch and what's your budget?",
    section: "timeline",
    part: 6,
    partTitle: "Timeline & Budget",
  },
  {
    id: "project-process",
    title: "Project Process",
    description: "How do you want to work together?",
    section: "projectProcess",
    part: 6,
    partTitle: "Timeline & Budget",
  },

  // PART 7: FINAL DETAILS
  {
    id: "domain-hosting",
    title: "Domain & Hosting",
    description: "Domain name and hosting details.",
    section: "domain",
    part: 7,
    partTitle: "Final Details",
  },
  {
    id: "final-questions",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 7,
    partTitle: "Final Details",
  },
];

export const totalPortfolioPages = portfolioPages.length;
