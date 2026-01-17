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
// WEBSITE-SPECIFIC SECTIONS
// ============================================

export const websiteAboutSchema = z.object({
  websiteType: optionalString,
  businessDescription: optionalString,
  targetAudience: optionalString,
  uniqueValue: optionalString,
  existingWebsite: optionalString,
  existingWebsiteUrl: optionalString,
  existingWebsiteLikes: optionalString,
  existingWebsiteDislikes: optionalString,
});

export const websiteGoalsSchema = z.object({
  primaryGoal: optionalString,
  secondaryGoals: checkboxGroup,
  successMeasures: optionalString,
  callToAction: optionalString,
});

export const websitePagesSchema = z.object({
  essentialPages: checkboxGroup,
  additionalPages: optionalString,
  contentReadiness: optionalString,
  needCopywriting: optionalString,
});

export const websiteFeaturesSchema = z.object({
  contactForm: optionalString,
  contactFormFields: checkboxGroup,
  mapLocation: optionalString,
  newsletter: optionalString,
  photoGallery: optionalString,
  videoContent: optionalString,
  testimonials: optionalString,
  faq: optionalString,
  otherFeatures: optionalString,
});

// ============================================
// COMBINED WEBSITE SCHEMA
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

export const websiteSchema = z.object({
  // Shared sections
  contactInfo: contactInfoSchema,
  branding: brandingSchema,
  designStyle: designStyleSchema,
  socialMedia: socialMediaSchema,
  timeline: timelineSchema,
  projectProcess: projectProcessSchema,
  domain: domainSchema,
  finalQuestions: finalQuestionsSchema,

  // Website-specific sections
  websiteAbout: websiteAboutSchema,
  websiteGoals: websiteGoalsSchema,
  websitePages: websitePagesSchema,
  websiteFeatures: websiteFeaturesSchema,
});

export type WebsiteData = z.infer<typeof websiteSchema>;

// ============================================
// DEFAULT VALUES
// ============================================

export const defaultWebsiteValues: WebsiteData = {
  // Shared sections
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

  // Website-specific sections
  websiteAbout: {
    websiteType: "",
    businessDescription: "",
    targetAudience: "",
    uniqueValue: "",
    existingWebsite: "",
    existingWebsiteUrl: "",
    existingWebsiteLikes: "",
    existingWebsiteDislikes: "",
  },
  websiteGoals: {
    primaryGoal: "",
    secondaryGoals: [],
    successMeasures: "",
    callToAction: "",
  },
  websitePages: {
    essentialPages: [],
    additionalPages: "",
    contentReadiness: "",
    needCopywriting: "",
  },
  websiteFeatures: {
    contactForm: "",
    contactFormFields: [],
    mapLocation: "",
    newsletter: "",
    photoGallery: "",
    videoContent: "",
    testimonials: "",
    faq: "",
    otherFeatures: "",
  },
};
