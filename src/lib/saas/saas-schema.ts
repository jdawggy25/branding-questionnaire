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
  brandingSchema,
  designStyleSchema,
  socialMediaSchema,
  timelineSchema,
  projectProcessSchema,
  domainSchema,
  finalQuestionsSchema,
} from "../questionnaire-schema";

// ============================================
// SAAS-SPECIFIC SECTIONS
// ============================================

// About Your Company/Product
export const saasAboutSchema = z.object({
  companyStage: optionalString, // Startup, growing, established
  productName: optionalString,
  productTagline: optionalString, // One-liner description
  productDescription: optionalString, // Fuller description
  targetMarket: optionalString, // SMB, Enterprise, Consumer
  industryVertical: checkboxGroup, // Tech, Healthcare, Finance, etc.
  currentWebsite: optionalString,
  currentWebsiteLikes: optionalString,
  currentWebsiteProblems: optionalString,
});

// SaaS Product Details
export const saasProductSchema = z.object({
  productType: checkboxGroup, // Web app, Mobile app, Desktop, API
  coreFeatures: optionalString, // Main features
  keyBenefits: checkboxGroup, // Time-saving, Cost-reduction, etc.
  competitorProducts: optionalString, // Who you compete with
  differentiators: optionalString, // What makes you unique
  hasDemo: optionalString, // Yes/No
  demoType: optionalString, // Interactive, Video, Free trial
  hasFreeVersion: optionalString, // Yes/No
});

// SaaS Goals
export const saasGoalsSchema = z.object({
  websitePurpose: checkboxGroup, // Generate leads, signups, demos
  primaryGoal: optionalString,
  successMeasures: checkboxGroup, // Signups, trials, demos, MQLs
  targetAudience: optionalString, // Decision makers, end users
  competitorSites: optionalString, // Sites you admire
});

// Pricing & Plans
export const saasPricingSchema = z.object({
  pricingModel: optionalString, // Subscription, Usage-based, Freemium
  pricingTiers: optionalString, // How many tiers
  showPricing: optionalString, // Yes, No, Contact for pricing
  hasFreeTrial: optionalString, // Yes/No
  trialLength: optionalString, // Duration
  hasFreePlan: optionalString, // Yes/No
  enterprisePlan: optionalString, // Yes/No - custom enterprise
  annualDiscount: optionalString, // Yes/No
});

// SaaS-Specific Features
export const saasFeaturesSchema = z.object({
  hasApi: optionalString, // Yes/No
  apiDocumentation: optionalString, // Yes/No - need docs section
  integrations: checkboxGroup, // Slack, Zapier, Salesforce, etc.
  securityFeatures: checkboxGroup, // SSO, SOC2, GDPR, etc.
  supportOptions: checkboxGroup, // Email, Chat, Phone, Knowledge base
  statusPage: optionalString, // Yes/No
  changelog: optionalString, // Yes/No
});

// SaaS Homepage
export const saasHomepageSchema = z.object({
  heroStyle: optionalString, // Video, Demo, Image, Animation
  aboveFoldElements: checkboxGroup, // CTA, demo, stats, logos
  socialProof: checkboxGroup, // Logos, testimonials, stats
  featureDisplay: optionalString, // Grid, tabs, scroll
  showPricingOnHome: optionalString, // Yes/No
  primaryCta: optionalString, // Start trial, Get demo, Sign up
  secondaryCta: optionalString, // Watch video, Learn more
});

// SaaS Pages
export const saasPagesSchema = z.object({
  essentialPages: checkboxGroup, // Features, Pricing, About, Contact
  featurePages: optionalString, // Individual pages per feature?
  useCasesPages: optionalString, // Pages for different use cases
  industryPages: optionalString, // Pages for different industries
  comparisonPages: optionalString, // vs Competitor pages
  resourcesSection: checkboxGroup, // Blog, Docs, Guides, Webinars
  legalPages: checkboxGroup, // Privacy, Terms, Security
  contentReadiness: optionalString, // Ready/Need help
});

// ============================================
// COMBINED SCHEMA
// ============================================

import {
  contactInfoSchema,
  brandingSchema,
  designStyleSchema,
  socialMediaSchema,
  timelineSchema,
  projectProcessSchema,
  domainSchema,
  finalQuestionsSchema,
} from "../questionnaire-schema";

export const saasSchema = z.object({
  // Shared sections
  contactInfo: contactInfoSchema,
  branding: brandingSchema,
  designStyle: designStyleSchema,
  socialMedia: socialMediaSchema,
  timeline: timelineSchema,
  projectProcess: projectProcessSchema,
  domain: domainSchema,
  finalQuestions: finalQuestionsSchema,

  // SaaS-specific sections
  saasAbout: saasAboutSchema,
  saasProduct: saasProductSchema,
  saasGoals: saasGoalsSchema,
  saasPricing: saasPricingSchema,
  saasFeatures: saasFeaturesSchema,
  saasHomepage: saasHomepageSchema,
  saasPages: saasPagesSchema,
});

export type SaasData = z.infer<typeof saasSchema>;

// Default values
export const defaultSaasValues: SaasData = {
  // Shared sections (must match actual schema field names from questionnaire-schema.ts)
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
  branding: {
    hasLogo: "",
    logoFormats: [],
    logoVersions: [],
    hasBrandColors: "",
    primaryColor: "",
    secondaryColor: "",
    accentColor: "",
    additionalColors: "",
    hasBrandFonts: "",
    brandFonts: "",
    hasStyleGuide: "",
  },
  designStyle: {
    preferredStyles: [],
    inspirationSite1Url: "",
    inspirationSite1Likes: "",
    inspirationSite2Url: "",
    inspirationSite2Likes: "",
    inspirationSite3Url: "",
    inspirationSite3Likes: "",
    dislikedSite1Url: "",
    dislikedSite1Reason: "",
    designElements: [],
  },
  socialMedia: {
    socialMediaAccounts: [],
    instagramHandle: "",
    facebookPage: "",
    tiktokHandle: "",
    pinterestProfile: "",
    youtubeChannel: "",
    twitterHandle: "",
    linkedinPage: "",
    socialIntegrations: [],
    socialCommerce: [],
  },
  timeline: {
    launchTimeline: "",
    specificDate: "",
    timelineEvents: [],
    timelineEventDetails: "",
    timelineFlexibility: "",
  },
  projectProcess: {
    decisionMaker: "",
    decisionSpeed: "",
    involvementLevel: "",
    weeklyTimeCommitment: "",
    preferredCommunication: [],
    updateFrequency: "",
  },
  domain: {
    hasDomain: "",
    domainName: "",
    domainIdeas: "",
    domainRegistrar: "",
    hasDomainAccess: "",
  },
  finalQuestions: {
    biggestConcern: "",
    wouldMakeFailure: "",
    wouldMakeSuccess: "",
    anythingElse: "",
    questionsForUs: "",
  },

  // SaaS-specific sections
  saasAbout: {
    companyStage: "",
    productName: "",
    productTagline: "",
    productDescription: "",
    targetMarket: "",
    industryVertical: [],
    currentWebsite: "",
    currentWebsiteLikes: "",
    currentWebsiteProblems: "",
  },
  saasProduct: {
    productType: [],
    coreFeatures: "",
    keyBenefits: [],
    competitorProducts: "",
    differentiators: "",
    hasDemo: "",
    demoType: "",
    hasFreeVersion: "",
  },
  saasGoals: {
    websitePurpose: [],
    primaryGoal: "",
    successMeasures: [],
    targetAudience: "",
    competitorSites: "",
  },
  saasPricing: {
    pricingModel: "",
    pricingTiers: "",
    showPricing: "",
    hasFreeTrial: "",
    trialLength: "",
    hasFreePlan: "",
    enterprisePlan: "",
    annualDiscount: "",
  },
  saasFeatures: {
    hasApi: "",
    apiDocumentation: "",
    integrations: [],
    securityFeatures: [],
    supportOptions: [],
    statusPage: "",
    changelog: "",
  },
  saasHomepage: {
    heroStyle: "",
    aboveFoldElements: [],
    socialProof: [],
    featureDisplay: "",
    showPricingOnHome: "",
    primaryCta: "",
    secondaryCta: "",
  },
  saasPages: {
    essentialPages: [],
    featurePages: "",
    useCasesPages: "",
    industryPages: "",
    comparisonPages: "",
    resourcesSection: [],
    legalPages: [],
    contentReadiness: "",
  },
};
