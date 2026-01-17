import { z } from "zod";

// Helper for optional string fields
const optionalString = z.string().optional().or(z.literal(""));

// Helper for checkbox group (array of strings)
const checkboxGroup = z.array(z.string()).default([]);

// ============================================
// PART 1: YOUR BUSINESS
// ============================================

// Section 1.1: Contact Information
export const contactInfoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  role: optionalString,
  businessName: z.string().min(1, "Business name is required"),
  businessEmail: z.string().email("Valid email is required"),
  phone: optionalString,
  streetAddress: optionalString,
  city: optionalString,
  stateProvince: optionalString,
  zipPostalCode: optionalString,
  country: optionalString,
  currentWebsite: optionalString,
  preferredContact: checkboxGroup,
  bestTimeToReach: optionalString,
});

// Section 1.2: About Your Business
export const aboutBusinessSchema = z.object({
  businessDescription: optionalString,
  yearEstablished: optionalString,
  businessStructure: optionalString,
  employeeCount: optionalString,
  physicalLocation: optionalString,
  currentSalesChannels: checkboxGroup,
  currentPlatform: optionalString,
  currentSetupLikes: optionalString,
  currentSetupProblems: optionalString,
  monthlyOnlineRevenue: optionalString,
});

// Section 1.3: Business Model & Strategy
export const businessModelSchema = z.object({
  idealCustomer: optionalString,
  primarySellTo: optionalString,
  customerAgeGroup: checkboxGroup,
  customerIncomeLevel: optionalString,
  customerLocation: optionalString,
  customerLocationCountries: optionalString,
  competitor1Name: optionalString,
  competitor1Website: optionalString,
  competitor2Name: optionalString,
  competitor2Website: optionalString,
  competitor3Name: optionalString,
  competitor3Website: optionalString,
  uniqueSellingProposition: optionalString,
  competitiveAdvantages: checkboxGroup,
  pricePositioning: optionalString,
});

// Section 1.4: Goals & Objectives
export const goalsSchema = z.object({
  reasonsForNewStore: checkboxGroup,
  primaryGoal: optionalString,
  sixMonthSuccess: optionalString,
  twoYearSuccess: optionalString,
  keyMetrics: checkboxGroup,
});

// ============================================
// PART 2: YOUR PRODUCTS & SERVICES
// ============================================

// Section 2.1: Product Types
export const productTypesSchema = z.object({
  whatYouSell: checkboxGroup,
  mainProductsDescription: optionalString,
  productCategories: optionalString,
});

// Section 2.2: Product Inventory
export const productInventorySchema = z.object({
  uniqueProductCount: optionalString,
  addNewProductsFrequency: optionalString,
  discontinueProducts: optionalString,
  hasVariations: optionalString,
  variationTypes: checkboxGroup,
  mostComplexVariations: optionalString,
  variationsDifferentPrices: optionalString,
  variationsDifferentWeights: optionalString,
  productSourcing: checkboxGroup,
});

// Section 2.3: Inventory Management
export const inventoryManagementSchema = z.object({
  currentInventoryTracking: optionalString,
  sellSameInventoryMultiplePlaces: optionalString,
  inventorySyncMethod: optionalString,
  inventoryFeatures: checkboxGroup,
  outOfStockHandling: optionalString,
});

// Section 2.4: Product Information & Content
export const productContentSchema = z.object({
  hasProductPhotos: optionalString,
  photosPerProduct: optionalString,
  hasProductVideos: optionalString,
  has360Views: optionalString,
  hasProductDescriptions: optionalString,
  hasDetailedSpecs: optionalString,
  hasProductDataSpreadsheet: optionalString,
  productDataAvailable: checkboxGroup,
});

// Section 2.5: Special Product Features
export const specialProductFeaturesSchema = z.object({
  purchasingOptions: checkboxGroup,
  customizationOptions: checkboxGroup,
  subscriptionOptions: checkboxGroup,
  displayFeatures: checkboxGroup,
});

// ============================================
// PART 3: PRICING & PAYMENTS
// ============================================

// Section 3.1: Pricing Structure
export const pricingStructureSchema = z.object({
  lowestPrice: optionalString,
  averagePrice: optionalString,
  highestPrice: optionalString,
  pricingMethod: optionalString,
  differentCustomerPricing: checkboxGroup,
  quantityTiers: optionalString,
  promotionTypes: checkboxGroup,
});

// Section 3.2: Discounts & Promotions
export const discountsSchema = z.object({
  offerCouponCodes: optionalString,
  discountTypes: checkboxGroup,
  discountRestrictions: checkboxGroup,
  automaticDiscounts: optionalString,
});

// Section 3.3: Payment Methods
export const paymentMethodsSchema = z.object({
  creditDebitCards: checkboxGroup,
  digitalWallets: checkboxGroup,
  buyNowPayLater: checkboxGroup,
  otherPaymentMethods: checkboxGroup,
  existingPaymentProcessor: optionalString,
});

// Section 3.4: Currency & International
export const currencySchema = z.object({
  primaryCurrency: optionalString,
  multiCurrency: optionalString,
  additionalCurrencies: optionalString,
  currencyConversion: optionalString,
});

// Section 3.5: Taxes
export const taxesSchema = z.object({
  collectSalesTax: optionalString,
  taxObligations: checkboxGroup,
  taxExemptProducts: optionalString,
  taxCalculationMethod: optionalString,
  hasTaxRegistrations: optionalString,
});

// ============================================
// PART 4: SHIPPING & FULFILLMENT
// ============================================

// Section 4.1: Shipping Locations
export const shippingLocationsSchema = z.object({
  shipFromAddress: optionalString,
  shipFromLocationType: optionalString,
  additionalShipFromLocations: optionalString,
  shipToLocations: checkboxGroup,
  localDeliveryRadius: optionalString,
  shipToState: optionalString,
  shipToRegionalStates: optionalString,
  shipToInternationalCountries: optionalString,
  noShipLocations: checkboxGroup,
  noShipCountries: optionalString,
  noShipStates: optionalString,
});

// Section 4.2: Shipping Methods & Rates
export const shippingMethodsSchema = z.object({
  shippingCarriers: checkboxGroup,
  carrierAccounts: optionalString,
  freeShippingOptions: checkboxGroup,
  freeShippingThreshold: optionalString,
  flatRateOptions: checkboxGroup,
  flatRateAmount: optionalString,
  calculatedRateOptions: checkboxGroup,
  otherShippingOptions: checkboxGroup,
  localDeliveryFee: optionalString,
  shippingSpeeds: checkboxGroup,
});

// Section 4.3: Fulfillment Process
export const fulfillmentSchema = z.object({
  whoFulfills: optionalString,
  fulfillmentService: optionalString,
  packagingType: checkboxGroup,
  packageExtras: checkboxGroup,
});

// Section 4.4: Product Weights & Dimensions
export const weightsDimensionsSchema = z.object({
  knowProductWeights: optionalString,
  knowPackagedDimensions: optionalString,
  typicalPackageSize: optionalString,
  typicalPackageWeight: optionalString,
});

// Section 4.5: Delivery Features
export const deliveryFeaturesSchema = z.object({
  trackingNotifications: checkboxGroup,
  deliveryOptions: checkboxGroup,
  specialHandling: checkboxGroup,
  otherDeliveryFeatures: checkboxGroup,
});

// Section 4.6: Returns & Exchanges
export const returnsSchema = z.object({
  returnPolicy: optionalString,
  returnWindow: optionalString,
  returnShippingPayer: optionalString,
  returnHandling: checkboxGroup,
  onlineReturnRequests: optionalString,
  extendedReturnOptions: checkboxGroup,
});

// ============================================
// PART 5: CUSTOMER EXPERIENCE
// ============================================

// Section 5.1: Customer Accounts
export const customerAccountsSchema = z.object({
  customerAccountRequirement: optionalString,
  signupLoginMethods: checkboxGroup,
  accountFeatures: checkboxGroup,
});

// Section 5.2: Wishlist & Saved Items
export const wishlistSchema = z.object({
  wantsWishlist: optionalString,
  wishlistFeatures: checkboxGroup,
});

// Section 5.3: Reviews & Ratings
export const reviewsSchema = z.object({
  wantsReviews: optionalString,
  reviewFeatures: checkboxGroup,
  importReviews: checkboxGroup,
  importReviewsSource: optionalString,
});

// Section 5.4: Customer Communication
export const customerCommunicationSchema = z.object({
  orderEmails: checkboxGroup,
  smsNotifications: optionalString,
  currentContactMethods: checkboxGroup,
  currentContactEmail: optionalString,
  currentContactPhone: optionalString,
  supportFeatures: checkboxGroup,
  businessHoursDays: optionalString,
  businessHoursTime: optionalString,
  businessHoursTimezone: optionalString,
  responseTime: optionalString,
});

// Section 5.5: Loyalty & Rewards
export const loyaltySchema = z.object({
  wantsLoyaltyProgram: optionalString,
  loyaltyProgramType: checkboxGroup,
  pointsRedemption: checkboxGroup,
});

// Section 5.6: Referral Program
export const referralSchema = z.object({
  wantsReferralProgram: optionalString,
  referrerReward: optionalString,
  referredReward: optionalString,
});

// ============================================
// PART 6: DESIGN & BRANDING
// ============================================

// Section 6.1: Current Branding
export const brandingSchema = z.object({
  hasLogo: optionalString,
  logoFormats: checkboxGroup,
  logoVersions: checkboxGroup,
  hasBrandColors: optionalString,
  primaryColor: optionalString,
  secondaryColor: optionalString,
  accentColor: optionalString,
  additionalColors: optionalString,
  hasBrandFonts: optionalString,
  brandFonts: optionalString,
  hasStyleGuide: optionalString,
});

// Section 6.2: Design Style & Preferences
export const designStyleSchema = z.object({
  preferredStyles: checkboxGroup,
  inspirationSite1Url: optionalString,
  inspirationSite1Likes: optionalString,
  inspirationSite2Url: optionalString,
  inspirationSite2Likes: optionalString,
  inspirationSite3Url: optionalString,
  inspirationSite3Likes: optionalString,
  dislikedSite1Url: optionalString,
  dislikedSite1Reason: optionalString,
  designElements: checkboxGroup,
});

// Section 6.3: Homepage Preferences
export const homepageSchema = z.object({
  homepageMustHave: checkboxGroup,
  homepageNiceToHave: checkboxGroup,
});

// Section 6.4: Photography & Imagery
export const photographySchema = z.object({
  photographyStyle: optionalString,
  needsPhotographyServices: checkboxGroup,
  hasLifestylePhotos: optionalString,
});

// Section 6.5: Mobile Experience
export const mobileSchema = z.object({
  mobileImportance: optionalString,
  expectedMobilePercentage: optionalString,
});

// ============================================
// PART 7: WEBSITE PAGES & CONTENT
// ============================================

// Section 7.1: Essential Pages
export const essentialPagesSchema = z.object({
  aboutCompanyPages: checkboxGroup,
  customerServicePages: checkboxGroup,
  legalPolicyPages: checkboxGroup,
  marketingContentPages: checkboxGroup,
  storeFeaturePages: checkboxGroup,
  otherPages: optionalString,
});

// Section 7.2: Content Readiness
export const contentReadinessSchema = z.object({
  contentStatus: optionalString,
  contentHelpNeeded: checkboxGroup,
});

// Section 7.3: Blog / Content Marketing
export const blogSchema = z.object({
  wantsBlog: optionalString,
  blogContentWriter: optionalString,
  blogTopics: checkboxGroup,
  blogFrequency: optionalString,
});

// Section 7.4: Navigation & Organization
export const navigationSchema = z.object({
  navigationStructure: optionalString,
  mainMenuItems: optionalString,
});

// ============================================
// PART 8: MARKETING & GROWTH
// ============================================

// Section 8.1: Email Marketing
export const emailMarketingSchema = z.object({
  wantsEmailCollection: optionalString,
  emailCollectionMethods: checkboxGroup,
  emailIncentive: optionalString,
  emailIncentiveAmount: optionalString,
  emailPlatform: optionalString,
  needsEmailSetupHelp: optionalString,
  emailAutomations: checkboxGroup,
});

// Section 8.2: Social Media
export const socialMediaSchema = z.object({
  socialMediaAccounts: checkboxGroup,
  instagramHandle: optionalString,
  facebookPage: optionalString,
  tiktokHandle: optionalString,
  pinterestProfile: optionalString,
  youtubeChannel: optionalString,
  twitterHandle: optionalString,
  linkedinPage: optionalString,
  socialIntegrations: checkboxGroup,
  socialCommerce: checkboxGroup,
});

// Section 8.3: Advertising & Paid Marketing
export const advertisingSchema = z.object({
  paidAdvertising: checkboxGroup,
  trackingPixels: checkboxGroup,
});

// Section 8.4: Search Engine Optimization (SEO)
export const seoSchema = z.object({
  seoImportance: optionalString,
  existingSeoWork: optionalString,
  targetKeywords: optionalString,
  needsSeoServices: optionalString,
});

// Section 8.5: Analytics & Tracking
export const analyticsSchema = z.object({
  hasGoogleAnalytics: optionalString,
  hasSearchConsole: optionalString,
  hasGoogleBusinessProfile: optionalString,
  wantToTrack: checkboxGroup,
});

// ============================================
// PART 9: INTEGRATIONS & TOOLS
// ============================================

// Section 9.1: Current Business Tools
export const businessToolsSchema = z.object({
  accountingTools: checkboxGroup,
  accountingToolName: optionalString,
  inventoryTools: checkboxGroup,
  inventoryToolName: optionalString,
  posTools: checkboxGroup,
  posToolName: optionalString,
  crmTools: checkboxGroup,
  crmToolName: optionalString,
  projectTools: checkboxGroup,
  communicationTools: checkboxGroup,
});

// Section 9.2: Required Integrations
export const requiredIntegrationsSchema = z.object({
  mustIntegrateTools: optionalString,
  integrationSync: checkboxGroup,
});

// Section 9.3: Third-Party Marketplaces
export const marketplacesSchema = z.object({
  sellOnMarketplaces: checkboxGroup,
  marketplaceSync: optionalString,
});

// Section 9.4: Fulfillment & Shipping
export const shippingSoftwareSchema = z.object({
  shippingSoftware: checkboxGroup,
  thirdPartyLogistics: checkboxGroup,
});

// Section 9.5: Other Integrations
export const otherIntegrationsSchema = z.object({
  liveChatIntegrations: checkboxGroup,
  reviewIntegrations: checkboxGroup,
  subscriptionIntegrations: checkboxGroup,
  loyaltyIntegrations: checkboxGroup,
  otherIntegrations: checkboxGroup,
});

// ============================================
// PART 10: LEGAL & COMPLIANCE
// ============================================

// Section 10.1: Business Registration
export const businessRegistrationSchema = z.object({
  businessRegistered: optionalString,
  hasEin: optionalString,
  hasBusinessBankAccount: optionalString,
  hasBusinessInsurance: optionalString,
});

// Section 10.2: Industry-Specific Compliance
export const industryComplianceSchema = z.object({
  industryRegulations: checkboxGroup,
  regulatedProducts: checkboxGroup,
});

// Section 10.3: Privacy & Data Protection
export const privacyComplianceSchema = z.object({
  sellsToEurope: optionalString,
  sellsToCalifornia: optionalString,
  sellsToCanada: optionalString,
  dataProtectionFeatures: checkboxGroup,
});

// Section 10.4: Accessibility
export const accessibilitySchema = z.object({
  wantsAccessibility: optionalString,
  accessibilityRequirements: checkboxGroup,
});

// Section 10.5: Policy Documents
export const policyDocumentsSchema = z.object({
  existingPolicies: checkboxGroup,
  needsPolicyHelp: optionalString,
});

// ============================================
// PART 11: TIMELINE, BUDGET & PROCESS
// ============================================

// Section 11.1: Timeline
export const timelineSchema = z.object({
  launchTimeline: optionalString,
  specificDate: optionalString,
  timelineEvents: checkboxGroup,
  timelineEventDetails: optionalString,
  timelineFlexibility: optionalString,
});

// Section 11.2: Budget
export const budgetSchema = z.object({
  buildBudget: optionalString,
  budgetFlexibility: optionalString,
  awareOfOngoingCosts: optionalString,
  monthlyBudget: optionalString,
  additionalServicesBudget: checkboxGroup,
});

// Section 11.3: Project Process
export const projectProcessSchema = z.object({
  decisionMaker: optionalString,
  decisionSpeed: optionalString,
  involvementLevel: optionalString,
  weeklyTimeCommitment: optionalString,
  preferredCommunication: checkboxGroup,
  updateFrequency: optionalString,
});

// Section 11.4: Post-Launch
export const postLaunchSchema = z.object({
  websiteManager: optionalString,
  ongoingHelpNeeded: checkboxGroup,
  needsTraining: optionalString,
  trainingFormat: checkboxGroup,
});

// ============================================
// PART 12: FINAL DETAILS
// ============================================

// Section 12.1: Domain Name
export const domainSchema = z.object({
  hasDomain: optionalString,
  domainName: optionalString,
  domainIdeas: optionalString,
  domainRegistrar: optionalString,
  hasDomainAccess: optionalString,
});

// Section 12.2: Hosting & Technical
export const hostingSchema = z.object({
  hasHosting: optionalString,
  hostingProvider: optionalString,
  hasDomainEmail: optionalString,
  emailProvider: optionalString,
});

// Section 12.3: Existing Assets
export const existingAssetsSchema = z.object({
  brandingAssets: checkboxGroup,
  productAssets: checkboxGroup,
  contentAssets: checkboxGroup,
  technicalAssets: checkboxGroup,
  otherAssets: checkboxGroup,
});

// Section 12.4: Migration
export const migrationSchema = z.object({
  migrationNeeds: checkboxGroup,
});

// Section 12.5: Anything Else
export const finalQuestionsSchema = z.object({
  biggestConcern: optionalString,
  wouldMakeFailure: optionalString,
  wouldMakeSuccess: optionalString,
  anythingElse: optionalString,
  questionsForUs: optionalString,
});

// ============================================
// COMBINED SCHEMA
// ============================================

export const questionnaireSchema = z.object({
  // Part 1
  contactInfo: contactInfoSchema,
  aboutBusiness: aboutBusinessSchema,
  businessModel: businessModelSchema,
  goals: goalsSchema,
  // Part 2
  productTypes: productTypesSchema,
  productInventory: productInventorySchema,
  inventoryManagement: inventoryManagementSchema,
  productContent: productContentSchema,
  specialProductFeatures: specialProductFeaturesSchema,
  // Part 3
  pricingStructure: pricingStructureSchema,
  discounts: discountsSchema,
  paymentMethods: paymentMethodsSchema,
  currency: currencySchema,
  taxes: taxesSchema,
  // Part 4
  shippingLocations: shippingLocationsSchema,
  shippingMethods: shippingMethodsSchema,
  fulfillment: fulfillmentSchema,
  weightsDimensions: weightsDimensionsSchema,
  deliveryFeatures: deliveryFeaturesSchema,
  returns: returnsSchema,
  // Part 5
  customerAccounts: customerAccountsSchema,
  wishlist: wishlistSchema,
  reviews: reviewsSchema,
  customerCommunication: customerCommunicationSchema,
  loyalty: loyaltySchema,
  referral: referralSchema,
  // Part 6
  branding: brandingSchema,
  designStyle: designStyleSchema,
  homepage: homepageSchema,
  photography: photographySchema,
  mobile: mobileSchema,
  // Part 7
  essentialPages: essentialPagesSchema,
  contentReadiness: contentReadinessSchema,
  blog: blogSchema,
  navigation: navigationSchema,
  // Part 8
  emailMarketing: emailMarketingSchema,
  socialMedia: socialMediaSchema,
  advertising: advertisingSchema,
  seo: seoSchema,
  analytics: analyticsSchema,
  // Part 9
  businessTools: businessToolsSchema,
  requiredIntegrations: requiredIntegrationsSchema,
  marketplaces: marketplacesSchema,
  shippingSoftware: shippingSoftwareSchema,
  otherIntegrations: otherIntegrationsSchema,
  // Part 10
  businessRegistration: businessRegistrationSchema,
  industryCompliance: industryComplianceSchema,
  privacyCompliance: privacyComplianceSchema,
  accessibility: accessibilitySchema,
  policyDocuments: policyDocumentsSchema,
  // Part 11
  timeline: timelineSchema,
  budget: budgetSchema,
  projectProcess: projectProcessSchema,
  postLaunch: postLaunchSchema,
  // Part 12
  domain: domainSchema,
  hosting: hostingSchema,
  existingAssets: existingAssetsSchema,
  migration: migrationSchema,
  finalQuestions: finalQuestionsSchema,
});

export type QuestionnaireData = z.infer<typeof questionnaireSchema>;

// Default values for initializing the form
export const defaultQuestionnaireValues: QuestionnaireData = {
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
  aboutBusiness: {
    businessDescription: "",
    yearEstablished: "",
    businessStructure: "",
    employeeCount: "",
    physicalLocation: "",
    currentSalesChannels: [],
    currentPlatform: "",
    currentSetupLikes: "",
    currentSetupProblems: "",
    monthlyOnlineRevenue: "",
  },
  businessModel: {
    idealCustomer: "",
    primarySellTo: "",
    customerAgeGroup: [],
    customerIncomeLevel: "",
    customerLocation: "",
    customerLocationCountries: "",
    competitor1Name: "",
    competitor1Website: "",
    competitor2Name: "",
    competitor2Website: "",
    competitor3Name: "",
    competitor3Website: "",
    uniqueSellingProposition: "",
    competitiveAdvantages: [],
    pricePositioning: "",
  },
  goals: {
    reasonsForNewStore: [],
    primaryGoal: "",
    sixMonthSuccess: "",
    twoYearSuccess: "",
    keyMetrics: [],
  },
  productTypes: {
    whatYouSell: [],
    mainProductsDescription: "",
    productCategories: "",
  },
  productInventory: {
    uniqueProductCount: "",
    addNewProductsFrequency: "",
    discontinueProducts: "",
    hasVariations: "",
    variationTypes: [],
    mostComplexVariations: "",
    variationsDifferentPrices: "",
    variationsDifferentWeights: "",
    productSourcing: [],
  },
  inventoryManagement: {
    currentInventoryTracking: "",
    sellSameInventoryMultiplePlaces: "",
    inventorySyncMethod: "",
    inventoryFeatures: [],
    outOfStockHandling: "",
  },
  productContent: {
    hasProductPhotos: "",
    photosPerProduct: "",
    hasProductVideos: "",
    has360Views: "",
    hasProductDescriptions: "",
    hasDetailedSpecs: "",
    hasProductDataSpreadsheet: "",
    productDataAvailable: [],
  },
  specialProductFeatures: {
    purchasingOptions: [],
    customizationOptions: [],
    subscriptionOptions: [],
    displayFeatures: [],
  },
  pricingStructure: {
    lowestPrice: "",
    averagePrice: "",
    highestPrice: "",
    pricingMethod: "",
    differentCustomerPricing: [],
    quantityTiers: "",
    promotionTypes: [],
  },
  discounts: {
    offerCouponCodes: "",
    discountTypes: [],
    discountRestrictions: [],
    automaticDiscounts: "",
  },
  paymentMethods: {
    creditDebitCards: [],
    digitalWallets: [],
    buyNowPayLater: [],
    otherPaymentMethods: [],
    existingPaymentProcessor: "",
  },
  currency: {
    primaryCurrency: "",
    multiCurrency: "",
    additionalCurrencies: "",
    currencyConversion: "",
  },
  taxes: {
    collectSalesTax: "",
    taxObligations: [],
    taxExemptProducts: "",
    taxCalculationMethod: "",
    hasTaxRegistrations: "",
  },
  shippingLocations: {
    shipFromAddress: "",
    shipFromLocationType: "",
    additionalShipFromLocations: "",
    shipToLocations: [],
    localDeliveryRadius: "",
    shipToState: "",
    shipToRegionalStates: "",
    shipToInternationalCountries: "",
    noShipLocations: [],
    noShipCountries: "",
    noShipStates: "",
  },
  shippingMethods: {
    shippingCarriers: [],
    carrierAccounts: "",
    freeShippingOptions: [],
    freeShippingThreshold: "",
    flatRateOptions: [],
    flatRateAmount: "",
    calculatedRateOptions: [],
    otherShippingOptions: [],
    localDeliveryFee: "",
    shippingSpeeds: [],
  },
  fulfillment: {
    whoFulfills: "",
    fulfillmentService: "",
    packagingType: [],
    packageExtras: [],
  },
  weightsDimensions: {
    knowProductWeights: "",
    knowPackagedDimensions: "",
    typicalPackageSize: "",
    typicalPackageWeight: "",
  },
  deliveryFeatures: {
    trackingNotifications: [],
    deliveryOptions: [],
    specialHandling: [],
    otherDeliveryFeatures: [],
  },
  returns: {
    returnPolicy: "",
    returnWindow: "",
    returnShippingPayer: "",
    returnHandling: [],
    onlineReturnRequests: "",
    extendedReturnOptions: [],
  },
  customerAccounts: {
    customerAccountRequirement: "",
    signupLoginMethods: [],
    accountFeatures: [],
  },
  wishlist: {
    wantsWishlist: "",
    wishlistFeatures: [],
  },
  reviews: {
    wantsReviews: "",
    reviewFeatures: [],
    importReviews: [],
    importReviewsSource: "",
  },
  customerCommunication: {
    orderEmails: [],
    smsNotifications: "",
    currentContactMethods: [],
    currentContactEmail: "",
    currentContactPhone: "",
    supportFeatures: [],
    businessHoursDays: "",
    businessHoursTime: "",
    businessHoursTimezone: "",
    responseTime: "",
  },
  loyalty: {
    wantsLoyaltyProgram: "",
    loyaltyProgramType: [],
    pointsRedemption: [],
  },
  referral: {
    wantsReferralProgram: "",
    referrerReward: "",
    referredReward: "",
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
  homepage: {
    homepageMustHave: [],
    homepageNiceToHave: [],
  },
  photography: {
    photographyStyle: "",
    needsPhotographyServices: [],
    hasLifestylePhotos: "",
  },
  mobile: {
    mobileImportance: "",
    expectedMobilePercentage: "",
  },
  essentialPages: {
    aboutCompanyPages: [],
    customerServicePages: [],
    legalPolicyPages: [],
    marketingContentPages: [],
    storeFeaturePages: [],
    otherPages: "",
  },
  contentReadiness: {
    contentStatus: "",
    contentHelpNeeded: [],
  },
  blog: {
    wantsBlog: "",
    blogContentWriter: "",
    blogTopics: [],
    blogFrequency: "",
  },
  navigation: {
    navigationStructure: "",
    mainMenuItems: "",
  },
  emailMarketing: {
    wantsEmailCollection: "",
    emailCollectionMethods: [],
    emailIncentive: "",
    emailIncentiveAmount: "",
    emailPlatform: "",
    needsEmailSetupHelp: "",
    emailAutomations: [],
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
  advertising: {
    paidAdvertising: [],
    trackingPixels: [],
  },
  seo: {
    seoImportance: "",
    existingSeoWork: "",
    targetKeywords: "",
    needsSeoServices: "",
  },
  analytics: {
    hasGoogleAnalytics: "",
    hasSearchConsole: "",
    hasGoogleBusinessProfile: "",
    wantToTrack: [],
  },
  businessTools: {
    accountingTools: [],
    accountingToolName: "",
    inventoryTools: [],
    inventoryToolName: "",
    posTools: [],
    posToolName: "",
    crmTools: [],
    crmToolName: "",
    projectTools: [],
    communicationTools: [],
  },
  requiredIntegrations: {
    mustIntegrateTools: "",
    integrationSync: [],
  },
  marketplaces: {
    sellOnMarketplaces: [],
    marketplaceSync: "",
  },
  shippingSoftware: {
    shippingSoftware: [],
    thirdPartyLogistics: [],
  },
  otherIntegrations: {
    liveChatIntegrations: [],
    reviewIntegrations: [],
    subscriptionIntegrations: [],
    loyaltyIntegrations: [],
    otherIntegrations: [],
  },
  businessRegistration: {
    businessRegistered: "",
    hasEin: "",
    hasBusinessBankAccount: "",
    hasBusinessInsurance: "",
  },
  industryCompliance: {
    industryRegulations: [],
    regulatedProducts: [],
  },
  privacyCompliance: {
    sellsToEurope: "",
    sellsToCalifornia: "",
    sellsToCanada: "",
    dataProtectionFeatures: [],
  },
  accessibility: {
    wantsAccessibility: "",
    accessibilityRequirements: [],
  },
  policyDocuments: {
    existingPolicies: [],
    needsPolicyHelp: "",
  },
  timeline: {
    launchTimeline: "",
    specificDate: "",
    timelineEvents: [],
    timelineEventDetails: "",
    timelineFlexibility: "",
  },
  budget: {
    buildBudget: "",
    budgetFlexibility: "",
    awareOfOngoingCosts: "",
    monthlyBudget: "",
    additionalServicesBudget: [],
  },
  projectProcess: {
    decisionMaker: "",
    decisionSpeed: "",
    involvementLevel: "",
    weeklyTimeCommitment: "",
    preferredCommunication: [],
    updateFrequency: "",
  },
  postLaunch: {
    websiteManager: "",
    ongoingHelpNeeded: [],
    needsTraining: "",
    trainingFormat: [],
  },
  domain: {
    hasDomain: "",
    domainName: "",
    domainIdeas: "",
    domainRegistrar: "",
    hasDomainAccess: "",
  },
  hosting: {
    hasHosting: "",
    hostingProvider: "",
    hasDomainEmail: "",
    emailProvider: "",
  },
  existingAssets: {
    brandingAssets: [],
    productAssets: [],
    contentAssets: [],
    technicalAssets: [],
    otherAssets: [],
  },
  migration: {
    migrationNeeds: [],
  },
  finalQuestions: {
    biggestConcern: "",
    wouldMakeFailure: "",
    wouldMakeSuccess: "",
    anythingElse: "",
    questionsForUs: "",
  },
};
