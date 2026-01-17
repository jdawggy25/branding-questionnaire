import { z } from "zod";

// Helper for optional string fields
const optionalString = z.string().optional().or(z.literal(""));

// Helper for checkbox group (array of strings)
const checkboxGroup = z.array(z.string()).default([]);

// ============================================
// RE-EXPORT SHARED SECTIONS
// ============================================
export {
  contactInfoSchema,
  timelineSchema,
  finalQuestionsSchema,
} from "../questionnaire-schema";

// ============================================
// PART 1: ABOUT YOU - Business Overview
// ============================================

export const businessOverviewSchema = z.object({
  businessDescription: optionalString,
  industry: optionalString,
  yearEstablished: optionalString,
  businessStage: optionalString,
  employeeCount: optionalString,
  targetMarket: optionalString,
  geographicReach: checkboxGroup,
  currentChallenges: optionalString,
});

// ============================================
// PART 2: BRAND FOUNDATION
// ============================================

// Target Audience
export const targetAudienceSchema = z.object({
  primaryAudience: optionalString,
  audienceAge: checkboxGroup,
  audienceGender: optionalString,
  audienceIncome: optionalString,
  audienceEducation: optionalString,
  audienceInterests: optionalString,
  audiencePainPoints: optionalString,
  audienceValues: optionalString,
  buyingBehavior: optionalString,
  audiencePersona: optionalString,
});

// Competitive Landscape
export const competitiveLandscapeSchema = z.object({
  competitor1Name: optionalString,
  competitor1Website: optionalString,
  competitor1Strengths: optionalString,
  competitor1Weaknesses: optionalString,
  competitor2Name: optionalString,
  competitor2Website: optionalString,
  competitor2Strengths: optionalString,
  competitor2Weaknesses: optionalString,
  competitor3Name: optionalString,
  competitor3Website: optionalString,
  competitor3Strengths: optionalString,
  competitor3Weaknesses: optionalString,
  marketPosition: optionalString,
  differentiators: optionalString,
  competitiveAdvantage: optionalString,
});

// ============================================
// PART 3: BRAND PERSONALITY
// ============================================

// Brand Values & Voice
export const brandValuesVoiceSchema = z.object({
  coreValues: checkboxGroup,
  customValues: optionalString,
  brandPersonality: checkboxGroup,
  brandTone: checkboxGroup,
  communicationStyle: optionalString,
  brandVoiceDescription: optionalString,
  wordsToDescribe: optionalString,
  wordsToAvoid: optionalString,
  brandArchetype: optionalString,
});

// Brand Goals & Vision
export const brandGoalsVisionSchema = z.object({
  brandMission: optionalString,
  brandVision: optionalString,
  taglineIdeas: optionalString,
  brandPromise: optionalString,
  shortTermGoals: optionalString,
  longTermGoals: optionalString,
  brandSuccess: optionalString,
  emotionalResponse: optionalString,
  brandPerception: optionalString,
});

// ============================================
// PART 4: VISUAL IDENTITY
// ============================================

// Current Brand Assets
export const currentBrandAssetsSchema = z.object({
  hasExistingBrand: optionalString,
  existingAssets: checkboxGroup,
  keepElements: checkboxGroup,
  changeElements: checkboxGroup,
  brandEvolution: optionalString,
  hasLogo: optionalString,
  logoFeedback: optionalString,
  currentLogoLikes: optionalString,
  currentLogoDislikes: optionalString,
});

// Colors & Typography
export const colorsTypographySchema = z.object({
  hasColorPreference: optionalString,
  preferredColors: checkboxGroup,
  avoidColors: checkboxGroup,
  colorMeaning: optionalString,
  primaryColorHex: optionalString,
  secondaryColorHex: optionalString,
  accentColorHex: optionalString,
  typographyStyle: checkboxGroup,
  fontPersonality: optionalString,
  hasTypographyPreference: optionalString,
  preferredFonts: optionalString,
});

// Design Inspiration
export const designInspirationSchema = z.object({
  preferredStyles: checkboxGroup,
  visualMood: checkboxGroup,
  inspirationBrand1: optionalString,
  inspirationBrand1Why: optionalString,
  inspirationBrand2: optionalString,
  inspirationBrand2Why: optionalString,
  inspirationBrand3: optionalString,
  inspirationBrand3Why: optionalString,
  dislikedBrand1: optionalString,
  dislikedBrand1Why: optionalString,
  visualElements: checkboxGroup,
  iconographyStyle: optionalString,
  photographyStyle: optionalString,
  illustrationStyle: optionalString,
});

// ============================================
// PART 5: BRAND APPLICATIONS
// ============================================

// Brand Deliverables
export const brandDeliverablesSchema = z.object({
  primaryDeliverables: checkboxGroup,
  logoVariations: checkboxGroup,
  printMaterials: checkboxGroup,
  digitalAssets: checkboxGroup,
  marketingMaterials: checkboxGroup,
  signagePackaging: checkboxGroup,
  socialMediaAssets: checkboxGroup,
  brandGuidelines: optionalString,
  guidelinesDepth: optionalString,
  additionalDeliverables: optionalString,
});

// Brand Usage
export const brandUsageSchema = z.object({
  primaryUsage: checkboxGroup,
  industrySpecific: optionalString,
  physicalApplications: checkboxGroup,
  digitalApplications: checkboxGroup,
  socialPlatforms: checkboxGroup,
  advertisingChannels: checkboxGroup,
  scalingNeeds: optionalString,
  specialConsiderations: optionalString,
});

// ============================================
// PART 6: PROJECT DETAILS
// ============================================

// Timeline & Budget for Branding
export const brandingTimelineBudgetSchema = z.object({
  projectTimeline: optionalString,
  specificDeadline: optionalString,
  deadlineReason: optionalString,
  timelineFlexibility: optionalString,
  budgetRange: optionalString,
  budgetFlexibility: optionalString,
  priorityLevel: optionalString,
  decisionMaker: optionalString,
  stakeholders: optionalString,
  approvalProcess: optionalString,
});

// ============================================
// COMBINED BRANDING SCHEMA
// ============================================

import {
  contactInfoSchema,
  timelineSchema,
  finalQuestionsSchema,
} from "../questionnaire-schema";

export const brandingQuestionnaireSchema = z.object({
  // Part 1: About You
  contactInfo: contactInfoSchema,
  businessOverview: businessOverviewSchema,

  // Part 2: Brand Foundation
  targetAudience: targetAudienceSchema,
  competitiveLandscape: competitiveLandscapeSchema,

  // Part 3: Brand Personality
  brandValuesVoice: brandValuesVoiceSchema,
  brandGoalsVision: brandGoalsVisionSchema,

  // Part 4: Visual Identity
  currentBrandAssets: currentBrandAssetsSchema,
  colorsTypography: colorsTypographySchema,
  designInspiration: designInspirationSchema,

  // Part 5: Brand Applications
  brandDeliverables: brandDeliverablesSchema,
  brandUsage: brandUsageSchema,

  // Part 6: Project Details
  brandingTimelineBudget: brandingTimelineBudgetSchema,
  finalQuestions: finalQuestionsSchema,
});

export type BrandingData = z.infer<typeof brandingQuestionnaireSchema>;

// ============================================
// DEFAULT VALUES
// ============================================

export const defaultBrandingValues: BrandingData = {
  // Part 1: About You
  contactInfo: {
    fullName: "",
    role: "",
    businessName: "",
    businessEmail: "",
    phone: "",
    streetAddress: "",
    city: "",
    stateProvince: "",
    zipPostalCode: "",
    country: "",
    currentWebsite: "",
    preferredContact: [],
    bestTimeToReach: "",
  },
  businessOverview: {
    businessDescription: "",
    industry: "",
    yearEstablished: "",
    businessStage: "",
    employeeCount: "",
    targetMarket: "",
    geographicReach: [],
    currentChallenges: "",
  },

  // Part 2: Brand Foundation
  targetAudience: {
    primaryAudience: "",
    audienceAge: [],
    audienceGender: "",
    audienceIncome: "",
    audienceEducation: "",
    audienceInterests: "",
    audiencePainPoints: "",
    audienceValues: "",
    buyingBehavior: "",
    audiencePersona: "",
  },
  competitiveLandscape: {
    competitor1Name: "",
    competitor1Website: "",
    competitor1Strengths: "",
    competitor1Weaknesses: "",
    competitor2Name: "",
    competitor2Website: "",
    competitor2Strengths: "",
    competitor2Weaknesses: "",
    competitor3Name: "",
    competitor3Website: "",
    competitor3Strengths: "",
    competitor3Weaknesses: "",
    marketPosition: "",
    differentiators: "",
    competitiveAdvantage: "",
  },

  // Part 3: Brand Personality
  brandValuesVoice: {
    coreValues: [],
    customValues: "",
    brandPersonality: [],
    brandTone: [],
    communicationStyle: "",
    brandVoiceDescription: "",
    wordsToDescribe: "",
    wordsToAvoid: "",
    brandArchetype: "",
  },
  brandGoalsVision: {
    brandMission: "",
    brandVision: "",
    taglineIdeas: "",
    brandPromise: "",
    shortTermGoals: "",
    longTermGoals: "",
    brandSuccess: "",
    emotionalResponse: "",
    brandPerception: "",
  },

  // Part 4: Visual Identity
  currentBrandAssets: {
    hasExistingBrand: "",
    existingAssets: [],
    keepElements: [],
    changeElements: [],
    brandEvolution: "",
    hasLogo: "",
    logoFeedback: "",
    currentLogoLikes: "",
    currentLogoDislikes: "",
  },
  colorsTypography: {
    hasColorPreference: "",
    preferredColors: [],
    avoidColors: [],
    colorMeaning: "",
    primaryColorHex: "",
    secondaryColorHex: "",
    accentColorHex: "",
    typographyStyle: [],
    fontPersonality: "",
    hasTypographyPreference: "",
    preferredFonts: "",
  },
  designInspiration: {
    preferredStyles: [],
    visualMood: [],
    inspirationBrand1: "",
    inspirationBrand1Why: "",
    inspirationBrand2: "",
    inspirationBrand2Why: "",
    inspirationBrand3: "",
    inspirationBrand3Why: "",
    dislikedBrand1: "",
    dislikedBrand1Why: "",
    visualElements: [],
    iconographyStyle: "",
    photographyStyle: "",
    illustrationStyle: "",
  },

  // Part 5: Brand Applications
  brandDeliverables: {
    primaryDeliverables: [],
    logoVariations: [],
    printMaterials: [],
    digitalAssets: [],
    marketingMaterials: [],
    signagePackaging: [],
    socialMediaAssets: [],
    brandGuidelines: "",
    guidelinesDepth: "",
    additionalDeliverables: "",
  },
  brandUsage: {
    primaryUsage: [],
    industrySpecific: "",
    physicalApplications: [],
    digitalApplications: [],
    socialPlatforms: [],
    advertisingChannels: [],
    scalingNeeds: "",
    specialConsiderations: "",
  },

  // Part 6: Project Details
  brandingTimelineBudget: {
    projectTimeline: "",
    specificDeadline: "",
    deadlineReason: "",
    timelineFlexibility: "",
    budgetRange: "",
    budgetFlexibility: "",
    priorityLevel: "",
    decisionMaker: "",
    stakeholders: "",
    approvalProcess: "",
  },
  finalQuestions: {
    biggestConcern: "",
    wouldMakeFailure: "",
    wouldMakeSuccess: "",
    anythingElse: "",
    questionsForUs: "",
  },
};
