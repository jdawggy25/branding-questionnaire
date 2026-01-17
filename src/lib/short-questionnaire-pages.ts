// Short Questionnaire page definitions
// Simplified 5-page version for quick client intake

export interface ShortQuestionnairePage {
  id: string;
  title: string;
  description: string;
  section: string; // Key in the short form data
  part: number;
  partTitle: string;
}

export const shortQuestionnairePages: ShortQuestionnairePage[] = [
  // Page 1: Contact Information
  {
    id: "contact-info",
    title: "Contact Information",
    description: "Let's start with your basic contact details.",
    section: "contactInfo",
    part: 1,
    partTitle: "Getting Started",
  },
  // Page 2: Business & Products
  {
    id: "business-products",
    title: "Your Business & Products",
    description: "Tell us about your business and what you're selling.",
    section: "businessProducts",
    part: 2,
    partTitle: "Your Business",
  },
  // Page 3: Branding & Design
  {
    id: "branding-design",
    title: "Branding & Design",
    description: "Share your visual style and brand preferences.",
    section: "brandingDesign",
    part: 3,
    partTitle: "Design",
  },
  // Page 4: Timeline & Budget
  {
    id: "timeline-budget",
    title: "Timeline & Budget",
    description: "When do you need to launch and what's your budget?",
    section: "timelineBudget",
    part: 4,
    partTitle: "Project Details",
  },
  // Page 5: Final Questions
  {
    id: "final",
    title: "Final Questions",
    description: "Anything else we should know?",
    section: "finalQuestions",
    part: 5,
    partTitle: "Wrap Up",
  },
];

export const shortTotalPages = shortQuestionnairePages.length;
