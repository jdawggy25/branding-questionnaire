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
// PORTFOLIO-SPECIFIC SECTIONS
// ============================================

// About Your Work (modified aboutBusiness for creatives)
export const portfolioAboutSchema = z.object({
  professionalTitle: optionalString, // "Photographer", "Designer", etc.
  specializations: checkboxGroup, // Areas of expertise
  yearsExperience: optionalString,
  workStyle: optionalString, // Freelance, agency, studio
  clientTypes: checkboxGroup, // Individual, business, corporate
  servicesOffered: optionalString, // Description of services
  currentWebsite: optionalString,
  websiteLikes: optionalString,
  websiteProblems: optionalString,
});

// Portfolio Goals (modified goals for creatives)
export const portfolioGoalsSchema = z.object({
  websitePurpose: checkboxGroup, // Attract clients, showcase work, etc.
  primaryGoal: optionalString,
  successMeasures: checkboxGroup, // Inquiries, views, bookings
  targetAudience: optionalString,
  competitorSites: optionalString, // Example sites they admire
});

// Portfolio Work section
export const portfolioWorkSchema = z.object({
  projectTypes: checkboxGroup, // Photography, Design, Illustration, etc.
  totalProjects: optionalString, // How many to showcase
  projectCategories: optionalString, // How to organize work
  caseStudiesNeeded: optionalString, // Yes/No/Maybe
  galleryStyle: optionalString, // Grid, Masonry, Carousel
  featuredProjects: optionalString, // Number to feature on homepage
  projectDetails: checkboxGroup, // What to include: title, client, date, etc.
  hasProjectImages: optionalString, // Yes/No/Some
  videoShowcase: optionalString, // Yes/No
  beforeAfterImages: optionalString, // Yes/No
});

// Testimonials section
export const portfolioTestimonialsSchema = z.object({
  hasTestimonials: optionalString, // Yes/No
  testimonialCount: optionalString, // How many
  testimonialFormat: checkboxGroup, // Text, video, logo, rating
  displayStyle: optionalString, // Slider, grid, featured
  clientLogos: optionalString, // Yes/No
});

// Portfolio Homepage
export const portfolioHomepageSchema = z.object({
  heroStyle: optionalString, // Full image, slideshow, video, minimal
  homepageElements: checkboxGroup, // Featured work, about snippet, services, testimonials
  featuredWorkCount: optionalString, // How many projects on homepage
  callToAction: optionalString, // Contact, view work, book
  showServices: optionalString, // Yes/No
  mobileEmphasis: checkboxGroup, // What's important on mobile
});

// Portfolio Pages
export const portfolioPagesSchema = z.object({
  essentialPages: checkboxGroup, // Work, About, Contact, Services, Blog
  servicesPage: optionalString, // Detailed services page?
  pricingPage: optionalString, // Show pricing?
  processPage: optionalString, // Show your process?
  faqPage: optionalString, // FAQ needed?
  blogNeeded: optionalString, // Yes/No
  contentReadiness: optionalString, // Ready/Need help
});

// Portfolio Contact/Newsletter
export const portfolioContactSchema = z.object({
  contactFormFields: checkboxGroup, // Name, email, phone, project type, budget
  inquiryTypes: checkboxGroup, // General, project, collaboration
  calendarBooking: optionalString, // Yes/No
  newsletterSignup: optionalString, // Yes/No
  socialLinks: checkboxGroup, // Which platforms
  autoResponse: optionalString, // Yes/No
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

export const portfolioSchema = z.object({
  // Shared sections
  contactInfo: contactInfoSchema,
  branding: brandingSchema,
  designStyle: designStyleSchema,
  socialMedia: socialMediaSchema,
  timeline: timelineSchema,
  projectProcess: projectProcessSchema,
  domain: domainSchema,
  finalQuestions: finalQuestionsSchema,

  // Portfolio-specific sections
  portfolioAbout: portfolioAboutSchema,
  portfolioGoals: portfolioGoalsSchema,
  portfolioWork: portfolioWorkSchema,
  portfolioTestimonials: portfolioTestimonialsSchema,
  portfolioHomepage: portfolioHomepageSchema,
  portfolioPages: portfolioPagesSchema,
  portfolioContact: portfolioContactSchema,
});

export type PortfolioData = z.infer<typeof portfolioSchema>;

// Default values
export const defaultPortfolioValues: PortfolioData = {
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

  // Portfolio-specific sections
  portfolioAbout: {
    professionalTitle: "",
    specializations: [],
    yearsExperience: "",
    workStyle: "",
    clientTypes: [],
    servicesOffered: "",
    currentWebsite: "",
    websiteLikes: "",
    websiteProblems: "",
  },
  portfolioGoals: {
    websitePurpose: [],
    primaryGoal: "",
    successMeasures: [],
    targetAudience: "",
    competitorSites: "",
  },
  portfolioWork: {
    projectTypes: [],
    totalProjects: "",
    projectCategories: "",
    caseStudiesNeeded: "",
    galleryStyle: "",
    featuredProjects: "",
    projectDetails: [],
    hasProjectImages: "",
    videoShowcase: "",
    beforeAfterImages: "",
  },
  portfolioTestimonials: {
    hasTestimonials: "",
    testimonialCount: "",
    testimonialFormat: [],
    displayStyle: "",
    clientLogos: "",
  },
  portfolioHomepage: {
    heroStyle: "",
    homepageElements: [],
    featuredWorkCount: "",
    callToAction: "",
    showServices: "",
    mobileEmphasis: [],
  },
  portfolioPages: {
    essentialPages: [],
    servicesPage: "",
    pricingPage: "",
    processPage: "",
    faqPage: "",
    blogNeeded: "",
    contentReadiness: "",
  },
  portfolioContact: {
    contactFormFields: [],
    inquiryTypes: [],
    calendarBooking: "",
    newsletterSignup: "",
    socialLinks: [],
    autoResponse: "",
  },
};
