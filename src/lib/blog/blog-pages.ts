import { QuestionnairePage } from "../questionnaire-types";

/**
 * Blog Questionnaire Pages
 * Estimated completion time: 8-12 minutes
 *
 * Structure:
 * Part 1: You & Your Blog (2 pages)
 * Part 2: Content Strategy (2 pages)
 * Part 3: Blog Features (2 pages)
 * Part 4: Design & Branding (2 pages)
 * Part 5: Marketing & Social (1 page)
 * Part 6: Project Details (3 pages)
 */

export const blogPages: QuestionnairePage[] = [
  // Part 1: You & Your Blog
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Let's start with your contact details",
    section: "contactInfo",
    part: 1,
    partTitle: "You & Your Blog",
  },
  {
    id: "blog-about",
    title: "About Your Blog",
    description: "Tell us about your blog or content site",
    section: "blogAbout",
    part: 1,
    partTitle: "You & Your Blog",
  },
  {
    id: "blog-goals",
    title: "Blog Goals",
    description: "What do you want your blog to achieve?",
    section: "blogGoals",
    part: 1,
    partTitle: "You & Your Blog",
  },

  // Part 2: Content Strategy
  {
    id: "content-strategy",
    title: "Content Strategy",
    description: "How will you organize and create content?",
    section: "contentStrategy",
    part: 2,
    partTitle: "Content Strategy",
  },
  {
    id: "blog-features",
    title: "Blog Features",
    description: "What features should your blog have?",
    section: "blogFeatures",
    part: 2,
    partTitle: "Content Strategy",
  },
  {
    id: "blog-monetization",
    title: "Monetization",
    description: "How will you monetize your blog?",
    section: "blogMonetization",
    part: 2,
    partTitle: "Content Strategy",
  },

  // Part 3: Design & Layout
  {
    id: "branding",
    title: "Branding",
    description: "Your blog's visual identity",
    section: "branding",
    part: 3,
    partTitle: "Design & Layout",
  },
  {
    id: "design-style",
    title: "Design Style",
    description: "What look and feel do you want?",
    section: "designStyle",
    part: 3,
    partTitle: "Design & Layout",
  },
  {
    id: "blog-homepage",
    title: "Homepage Layout",
    description: "How should your homepage look?",
    section: "blogHomepage",
    part: 3,
    partTitle: "Design & Layout",
  },
  {
    id: "blog-pages",
    title: "Essential Pages",
    description: "What pages does your blog need?",
    section: "blogPages",
    part: 3,
    partTitle: "Design & Layout",
  },

  // Part 4: Marketing & Social
  {
    id: "social-media",
    title: "Social Media",
    description: "Connect your social platforms",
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
    description: "Your blog's web address",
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

export const blogTotalParts = 5;
