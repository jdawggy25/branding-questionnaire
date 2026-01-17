import { z } from "zod";

// Helper for optional string fields
const optionalString = z.string().optional().or(z.literal(""));

// Helper for checkbox group (array of strings)
const checkboxGroup = z.array(z.string()).default([]);

// ============================================
// SHORT QUESTIONNAIRE SCHEMA
// Simplified version for quick client intake
// ============================================

// Page 1: Contact Information (essential fields only)
export const shortContactInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  businessName: z.string().min(1, "Business name is required"),
  businessEmail: z.string().email("Valid email is required"),
  phone: optionalString,
  currentWebsite: optionalString,
});

// Page 2: Business & Products (combined essential fields)
export const shortBusinessProductsSchema = z.object({
  // About the business
  businessDescription: optionalString,
  currentSalesChannels: checkboxGroup,
  // Products
  whatYouSell: checkboxGroup,
  mainProductsDescription: optionalString,
  productCategories: optionalString,
});

// Page 3: Branding & Design (combined essential fields)
export const shortBrandingDesignSchema = z.object({
  // Branding
  hasLogo: optionalString,
  hasBrandColors: optionalString,
  primaryColor: optionalString,
  secondaryColor: optionalString,
  // Design preferences
  preferredStyles: checkboxGroup,
  inspirationSite1Url: optionalString,
  inspirationSite1Likes: optionalString,
});

// Page 4: Timeline & Budget (combined essential fields)
export const shortTimelineBudgetSchema = z.object({
  // Timeline
  launchTimeline: optionalString,
  specificDate: optionalString,
  // Budget
  buildBudget: optionalString,
  budgetFlexibility: optionalString,
});

// Page 5: Final Questions (reuse key fields)
export const shortFinalQuestionsSchema = z.object({
  biggestConcern: optionalString,
  wouldMakeSuccess: optionalString,
  anythingElse: optionalString,
});

// ============================================
// COMBINED SHORT SCHEMA
// ============================================

export const shortQuestionnaireSchema = z.object({
  questionnaireType: z.literal("short").default("short"),
  contactInfo: shortContactInfoSchema,
  businessProducts: shortBusinessProductsSchema,
  brandingDesign: shortBrandingDesignSchema,
  timelineBudget: shortTimelineBudgetSchema,
  finalQuestions: shortFinalQuestionsSchema,
});

export type ShortQuestionnaireData = z.infer<typeof shortQuestionnaireSchema>;

// Default values for initializing the form
export const defaultShortQuestionnaireValues: ShortQuestionnaireData = {
  questionnaireType: "short",
  contactInfo: {
    fullName: "",
    businessName: "",
    businessEmail: "",
    phone: "",
    currentWebsite: "",
  },
  businessProducts: {
    businessDescription: "",
    currentSalesChannels: [],
    whatYouSell: [],
    mainProductsDescription: "",
    productCategories: "",
  },
  brandingDesign: {
    hasLogo: "",
    hasBrandColors: "",
    primaryColor: "",
    secondaryColor: "",
    preferredStyles: [],
    inspirationSite1Url: "",
    inspirationSite1Likes: "",
  },
  timelineBudget: {
    launchTimeline: "",
    specificDate: "",
    buildBudget: "",
    budgetFlexibility: "",
  },
  finalQuestions: {
    biggestConcern: "",
    wouldMakeSuccess: "",
    anythingElse: "",
  },
};
