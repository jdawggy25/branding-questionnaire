import { QuestionnairePage } from "../questionnaire-types";

export const brandingPages: QuestionnairePage[] = [
  // Part 1: About You
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Tell us how to reach you",
    section: "contactInfo",
    part: 1,
    partTitle: "About You",
  },
  {
    id: "business-overview",
    title: "Business Overview",
    description: "Tell us about your business and what you do",
    section: "businessOverview",
    part: 1,
    partTitle: "About You",
  },

  // Part 2: Brand Foundation
  {
    id: "target-audience",
    title: "Target Audience",
    description: "Who are your ideal customers?",
    section: "targetAudience",
    part: 2,
    partTitle: "Brand Foundation",
  },
  {
    id: "competitive-landscape",
    title: "Competitive Landscape",
    description: "Tell us about your competitors and market position",
    section: "competitiveLandscape",
    part: 2,
    partTitle: "Brand Foundation",
  },

  // Part 3: Brand Personality
  {
    id: "brand-values-voice",
    title: "Brand Values & Voice",
    description: "What does your brand stand for?",
    section: "brandValuesVoice",
    part: 3,
    partTitle: "Brand Personality",
  },
  {
    id: "brand-goals-vision",
    title: "Brand Goals & Vision",
    description: "Where is your brand headed?",
    section: "brandGoalsVision",
    part: 3,
    partTitle: "Brand Personality",
  },

  // Part 4: Visual Identity
  {
    id: "current-brand-assets",
    title: "Current Brand Assets",
    description: "What brand materials do you already have?",
    section: "currentBrandAssets",
    part: 4,
    partTitle: "Visual Identity",
  },
  {
    id: "colors-typography",
    title: "Colors & Typography",
    description: "Your color and font preferences",
    section: "colorsTypography",
    part: 4,
    partTitle: "Visual Identity",
  },
  {
    id: "design-inspiration",
    title: "Design Inspiration",
    description: "What visual styles inspire you?",
    section: "designInspiration",
    part: 4,
    partTitle: "Visual Identity",
  },

  // Part 5: Brand Applications
  {
    id: "brand-deliverables",
    title: "Brand Deliverables",
    description: "What do you need us to create?",
    section: "brandDeliverables",
    part: 5,
    partTitle: "Brand Applications",
  },
  {
    id: "brand-usage",
    title: "Brand Usage",
    description: "Where will your brand be used?",
    section: "brandUsage",
    part: 5,
    partTitle: "Brand Applications",
  },

  // Part 6: Project Details
  {
    id: "branding-timeline-budget",
    title: "Timeline & Budget",
    description: "When do you need your brand and what's your budget?",
    section: "brandingTimelineBudget",
    part: 6,
    partTitle: "Project Details",
  },
  {
    id: "final-questions",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 6,
    partTitle: "Project Details",
  },
];

export const brandingTotalParts = 6;
