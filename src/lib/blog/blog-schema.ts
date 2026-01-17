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
// BLOG-SPECIFIC SECTIONS
// ============================================

// About Your Blog/Content (modified aboutBusiness for bloggers/content creators)
export const blogAboutSchema = z.object({
  blogNiche: optionalString, // Primary topic/niche
  contentTypes: checkboxGroup, // Articles, tutorials, news, reviews, etc.
  targetReaders: optionalString, // Who reads your content
  blogPersona: optionalString, // Individual blogger, team, company blog
  existingContent: optionalString, // How much content exists
  postingFrequency: optionalString, // How often do you post
  currentPlatform: optionalString, // WordPress, Medium, etc.
  currentPlatformLikes: optionalString,
  currentPlatformProblems: optionalString,
  authorCount: optionalString, // Single or multiple authors
});

// Blog Goals
export const blogGoalsSchema = z.object({
  blogPurpose: checkboxGroup, // Build audience, establish expertise, monetize, etc.
  primaryGoal: optionalString,
  successMeasures: checkboxGroup, // Traffic, subscribers, engagement, revenue
  targetAudience: optionalString,
  competitorBlogs: optionalString, // Example blogs they admire
});

// Content Strategy
export const contentStrategySchema = z.object({
  contentCategories: optionalString, // How to organize content
  featuredContentTypes: checkboxGroup, // Series, guides, tutorials, reviews
  authorProfiles: optionalString, // Yes/No - author bios
  guestPosts: optionalString, // Accept guest contributions?
  contentSchedule: optionalString, // Editorial calendar needs
  existingContentMigration: optionalString, // Yes/No - migrate old posts
  postCount: optionalString, // How many posts to migrate
});

// Blog Features
export const blogFeaturesSchema = z.object({
  commentsEnabled: optionalString, // Yes/No
  commentModeration: optionalString, // Pre-approve, auto-approve, etc.
  socialSharing: checkboxGroup, // Which platforms
  newsletterIntegration: optionalString, // Yes/No
  newsletterPlatform: optionalString, // Mailchimp, ConvertKit, etc.
  searchFunctionality: optionalString, // Yes/No
  relatedPosts: optionalString, // Yes/No
  tableOfContents: optionalString, // Yes/No for long articles
  readingTime: optionalString, // Show estimated reading time
  viewCount: optionalString, // Show view counts
});

// Blog Monetization
export const blogMonetizationSchema = z.object({
  monetizationPlans: checkboxGroup, // Ads, affiliate, sponsored, products
  adsPlacement: optionalString, // If ads: where
  affiliateDisclosure: optionalString, // Yes/No - need disclosure
  paidContent: optionalString, // Membership/paywall?
  membershipPlatform: optionalString, // Patreon, Memberful, etc.
  productSales: optionalString, // Selling digital products?
});

// Blog Homepage
export const blogHomepageSchema = z.object({
  homepageLayout: optionalString, // Magazine, minimal, featured post
  featuredContentCount: optionalString, // How many posts on homepage
  categoriesDisplay: optionalString, // How to show categories
  sidebarElements: checkboxGroup, // About, categories, popular, newsletter
  heroStyle: optionalString, // Latest post, featured, custom
  paginationStyle: optionalString, // Numbered, infinite scroll, load more
});

// Blog Pages
export const blogPagesSchema = z.object({
  essentialPages: checkboxGroup, // About, Contact, Archive, Categories
  aboutPageStyle: optionalString, // Personal story, credentials, etc.
  resourcePage: optionalString, // Yes/No - recommended resources
  startHerePage: optionalString, // Yes/No - for new readers
  archivePage: optionalString, // Yes/No - full archive
  privacyPolicy: optionalString, // Yes/No
  mediaKit: optionalString, // Yes/No - for sponsors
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

export const blogSchema = z.object({
  // Shared sections
  contactInfo: contactInfoSchema,
  branding: brandingSchema,
  designStyle: designStyleSchema,
  socialMedia: socialMediaSchema,
  timeline: timelineSchema,
  projectProcess: projectProcessSchema,
  domain: domainSchema,
  finalQuestions: finalQuestionsSchema,

  // Blog-specific sections
  blogAbout: blogAboutSchema,
  blogGoals: blogGoalsSchema,
  contentStrategy: contentStrategySchema,
  blogFeatures: blogFeaturesSchema,
  blogMonetization: blogMonetizationSchema,
  blogHomepage: blogHomepageSchema,
  blogPages: blogPagesSchema,
});

export type BlogData = z.infer<typeof blogSchema>;

// Default values
export const defaultBlogValues: BlogData = {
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

  // Blog-specific sections
  blogAbout: {
    blogNiche: "",
    contentTypes: [],
    targetReaders: "",
    blogPersona: "",
    existingContent: "",
    postingFrequency: "",
    currentPlatform: "",
    currentPlatformLikes: "",
    currentPlatformProblems: "",
    authorCount: "",
  },
  blogGoals: {
    blogPurpose: [],
    primaryGoal: "",
    successMeasures: [],
    targetAudience: "",
    competitorBlogs: "",
  },
  contentStrategy: {
    contentCategories: "",
    featuredContentTypes: [],
    authorProfiles: "",
    guestPosts: "",
    contentSchedule: "",
    existingContentMigration: "",
    postCount: "",
  },
  blogFeatures: {
    commentsEnabled: "",
    commentModeration: "",
    socialSharing: [],
    newsletterIntegration: "",
    newsletterPlatform: "",
    searchFunctionality: "",
    relatedPosts: "",
    tableOfContents: "",
    readingTime: "",
    viewCount: "",
  },
  blogMonetization: {
    monetizationPlans: [],
    adsPlacement: "",
    affiliateDisclosure: "",
    paidContent: "",
    membershipPlatform: "",
    productSales: "",
  },
  blogHomepage: {
    homepageLayout: "",
    featuredContentCount: "",
    categoriesDisplay: "",
    sidebarElements: [],
    heroStyle: "",
    paginationStyle: "",
  },
  blogPages: {
    essentialPages: [],
    aboutPageStyle: "",
    resourcePage: "",
    startHerePage: "",
    archivePage: "",
    privacyPolicy: "",
    mediaKit: "",
    contentReadiness: "",
  },
};
