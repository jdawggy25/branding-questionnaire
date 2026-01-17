/**
 * Test data for the questionnaire form
 * Use this to quickly fill the form with realistic data for testing
 */

import { QuestionnaireData } from "./questionnaire-schema";

// Complete test data that fills out every field
export const completeTestData: QuestionnaireData = {
  // PART 1: YOUR BUSINESS
  contactInfo: {
    fullName: "John Smith",
    role: "CEO",
    businessName: "Test Company LLC",
    businessEmail: "john@testcompany.com",
    phone: "(555) 123-4567",
    streetAddress: "123 Main Street",
    city: "New York",
    stateProvince: "NY",
    zipPostalCode: "10001",
    country: "United States",
    currentWebsite: "https://testcompany.com",
    preferredContact: ["email", "phone"],
    bestTimeToReach: "Weekday mornings, 9am-12pm EST",
  },
  aboutBusiness: {
    businessDescription: "We sell handmade artisan jewelry inspired by nature and sustainable materials.",
    yearEstablished: "2020",
    businessStructure: "llc",
    employeeCount: "2_5",
    physicalLocation: "home_based",
    currentSalesChannels: ["website", "etsy", "farmers_market", "social_media"],
    currentPlatform: "Shopify",
    currentSetupLikes: "Easy to manage products, good mobile app",
    currentSetupProblems: "Limited customization, high transaction fees",
    monthlyOnlineRevenue: "5k_10k",
  },
  businessModel: {
    idealCustomer: "Women aged 25-45 who value sustainability and unique handmade items",
    primarySellTo: "b2c",
    customerAgeGroup: ["25_34", "35_44"],
    customerIncomeLevel: "middle_upper",
    customerLocation: "north_america",
    customerLocationCountries: "USA, Canada",
    competitor1Name: "Etsy Competitor 1",
    competitor1Website: "https://competitor1.com",
    competitor2Name: "Local Jeweler",
    competitor2Website: "https://localjeweler.com",
    competitor3Name: "Big Box Retailer",
    competitor3Website: "https://bigbox.com",
    uniqueSellingProposition: "100% sustainable materials with a lifetime repair guarantee",
    competitiveAdvantages: ["unique_products", "quality", "customer_service", "sustainability"],
    pricePositioning: "premium",
  },
  goals: {
    reasonsForNewStore: ["better_design", "more_features", "lower_fees", "own_brand"],
    primaryGoal: "Increase online sales by 50% in the first year",
    sixMonthSuccess: "$15,000/month in revenue with 500 email subscribers",
    twoYearSuccess: "$50,000/month revenue, wholesale partnerships, retail presence",
    keyMetrics: ["revenue", "conversion_rate", "average_order_value", "customer_retention"],
  },

  // PART 2: YOUR PRODUCTS & SERVICES
  productTypes: {
    whatYouSell: ["physical_products", "gift_cards"],
    mainProductsDescription: "Handmade necklaces, earrings, bracelets, and rings made from recycled metals and ethically sourced gemstones",
    productCategories: "Necklaces, Earrings, Bracelets, Rings, Gift Sets, Limited Editions",
  },
  productInventory: {
    uniqueProductCount: "51_100",
    addNewProductsFrequency: "monthly",
    discontinueProducts: "occasionally",
    hasVariations: "yes",
    variationTypes: ["size", "color", "material", "style"],
    mostComplexVariations: "Ring with 5 sizes, 3 metal types, and 10 gemstone options",
    variationsDifferentPrices: "yes",
    variationsDifferentWeights: "yes",
    productSourcing: ["handmade", "local_suppliers"],
  },
  inventoryManagement: {
    currentInventoryTracking: "spreadsheet",
    sellSameInventoryMultiplePlaces: "yes",
    inventorySyncMethod: "manual",
    inventoryFeatures: ["low_stock_alerts", "backorder", "preorder"],
    outOfStockHandling: "hide_product",
  },
  productContent: {
    hasProductPhotos: "yes",
    photosPerProduct: "5_plus",
    hasProductVideos: "some",
    has360Views: "no",
    hasProductDescriptions: "yes",
    hasDetailedSpecs: "yes",
    hasProductDataSpreadsheet: "yes",
    productDataAvailable: ["sku", "title", "description", "price", "weight", "dimensions"],
  },
  specialProductFeatures: {
    purchasingOptions: ["single_purchase", "gift_wrap"],
    customizationOptions: ["engraving", "custom_sizing"],
    subscriptionOptions: [],
    displayFeatures: ["quick_view", "zoom", "related_products", "recently_viewed"],
  },

  // PART 3: PRICING & PAYMENTS
  pricingStructure: {
    lowestPrice: "25",
    averagePrice: "150",
    highestPrice: "500",
    pricingMethod: "cost_plus",
    differentCustomerPricing: ["wholesale"],
    quantityTiers: "yes",
    promotionTypes: ["percentage_off", "free_shipping", "bundle_discount"],
  },
  discounts: {
    offerCouponCodes: "yes",
    discountTypes: ["percentage", "fixed_amount", "free_shipping"],
    discountRestrictions: ["minimum_purchase", "specific_products", "one_per_customer"],
    automaticDiscounts: "yes",
  },
  paymentMethods: {
    creditDebitCards: ["visa", "mastercard", "amex", "discover"],
    digitalWallets: ["apple_pay", "google_pay", "paypal"],
    buyNowPayLater: ["afterpay", "klarna"],
    otherPaymentMethods: [],
    existingPaymentProcessor: "Stripe",
  },
  currency: {
    primaryCurrency: "USD",
    multiCurrency: "yes",
    additionalCurrencies: "CAD, EUR, GBP",
    currencyConversion: "automatic",
  },
  taxes: {
    collectSalesTax: "yes",
    taxObligations: ["usa_states", "canada"],
    taxExemptProducts: "no",
    taxCalculationMethod: "automatic",
    hasTaxRegistrations: "yes",
  },

  // PART 4: SHIPPING & FULFILLMENT
  shippingLocations: {
    shipFromAddress: "123 Workshop Lane, Brooklyn, NY 11201",
    shipFromLocationType: "home_based",
    additionalShipFromLocations: "no",
    shipToLocations: ["usa", "canada", "international"],
    localDeliveryRadius: "",
    shipToState: "",
    shipToRegionalStates: "",
    shipToInternationalCountries: "UK, Australia, Germany, France",
    noShipLocations: [],
    noShipCountries: "Russia, North Korea",
    noShipStates: "",
  },
  shippingMethods: {
    shippingCarriers: ["usps", "ups", "fedex"],
    carrierAccounts: "yes",
    freeShippingOptions: ["threshold"],
    freeShippingThreshold: "75",
    flatRateOptions: ["domestic"],
    flatRateAmount: "5.99",
    calculatedRateOptions: ["weight_based"],
    otherShippingOptions: [],
    localDeliveryFee: "",
    shippingSpeeds: ["standard", "expedited", "overnight"],
  },
  fulfillment: {
    whoFulfills: "self",
    fulfillmentService: "",
    packagingType: ["boxes", "mailers", "custom_branded"],
    packageExtras: ["tissue_paper", "thank_you_card", "samples"],
  },
  weightsDimensions: {
    knowProductWeights: "yes",
    knowPackagedDimensions: "yes",
    typicalPackageSize: "6x4x2 inches",
    typicalPackageWeight: "4 oz",
  },
  deliveryFeatures: {
    trackingNotifications: ["shipped", "out_for_delivery", "delivered"],
    deliveryOptions: ["signature_required"],
    specialHandling: ["fragile"],
    otherDeliveryFeatures: ["gift_message"],
  },
  returns: {
    returnPolicy: "30_days",
    returnWindow: "30",
    returnShippingPayer: "customer",
    returnHandling: ["refund", "exchange", "store_credit"],
    onlineReturnRequests: "yes",
    extendedReturnOptions: ["holiday_extended"],
  },

  // PART 5: CUSTOMER EXPERIENCE
  customerAccounts: {
    customerAccountRequirement: "optional",
    signupLoginMethods: ["email", "google", "apple"],
    accountFeatures: ["order_history", "saved_addresses", "wishlist", "reorder"],
  },
  wishlist: {
    wantsWishlist: "yes",
    wishlistFeatures: ["save_for_later", "share", "move_to_cart"],
  },
  reviews: {
    wantsReviews: "yes",
    reviewFeatures: ["star_rating", "photos", "verified_buyer"],
    importReviews: ["judge_me"],
    importReviewsSource: "Judge.me - about 150 reviews",
  },
  customerCommunication: {
    orderEmails: ["confirmation", "shipped", "delivered", "review_request"],
    smsNotifications: "optional",
    currentContactMethods: ["email", "instagram_dm"],
    currentContactEmail: "hello@testcompany.com",
    currentContactPhone: "(555) 123-4567",
    supportFeatures: ["faq", "contact_form", "live_chat"],
    businessHoursDays: "Monday - Friday",
    businessHoursTime: "9am - 5pm",
    businessHoursTimezone: "EST",
    responseTime: "24_hours",
  },
  loyalty: {
    wantsLoyaltyProgram: "future",
    loyaltyProgramType: ["points", "referral"],
    pointsRedemption: ["discount", "free_shipping"],
  },
  referral: {
    wantsReferralProgram: "yes",
    referrerReward: "$10 store credit",
    referredReward: "10% off first order",
  },

  // PART 6: DESIGN & BRANDING
  branding: {
    hasLogo: "yes",
    logoFormats: ["png", "svg", "ai"],
    logoVersions: ["full_color", "white", "black"],
    hasBrandColors: "yes",
    primaryColor: "#2D5A4A",
    secondaryColor: "#D4A574",
    accentColor: "#1A1A1A",
    additionalColors: "#F5F5F0, #8B7355",
    hasBrandFonts: "yes",
    brandFonts: "Playfair Display (headings), Lato (body)",
    hasStyleGuide: "basic",
  },
  designStyle: {
    preferredStyles: ["minimal", "elegant", "organic", "premium"],
    inspirationSite1Url: "https://mejuri.com",
    inspirationSite1Likes: "Clean layout, beautiful product photography, easy navigation",
    inspirationSite2Url: "https://catbirdnyc.com",
    inspirationSite2Likes: "Artistic feel, storytelling, unique personality",
    inspirationSite3Url: "https://analuisa.com",
    inspirationSite3Likes: "Mobile experience, quick checkout, sustainability messaging",
    dislikedSite1Url: "https://example-cluttered-site.com",
    dislikedSite1Reason: "Too cluttered, hard to find products, slow loading",
    designElements: ["large_images", "white_space", "subtle_animations", "custom_cursor"],
  },
  homepage: {
    homepageMustHave: ["hero_banner", "featured_products", "collections", "testimonials", "instagram_feed"],
    homepageNiceToHave: ["video_background", "countdown_timer", "popup"],
  },
  photography: {
    photographyStyle: "lifestyle_and_product",
    needsPhotographyServices: ["product_retouching"],
    hasLifestylePhotos: "yes",
  },
  mobile: {
    mobileImportance: "critical",
    expectedMobilePercentage: "70_plus",
  },

  // PART 7: WEBSITE PAGES & CONTENT
  essentialPages: {
    aboutCompanyPages: ["about_us", "our_story", "sustainability"],
    customerServicePages: ["contact", "faq", "shipping_info", "returns"],
    legalPolicyPages: ["privacy_policy", "terms_of_service", "refund_policy"],
    marketingContentPages: ["blog", "lookbook"],
    storeFeaturePages: ["gift_cards", "wholesale"],
    otherPages: "Custom ring sizer page, Care instructions",
  },
  contentReadiness: {
    contentStatus: "partial",
    contentHelpNeeded: ["copywriting", "seo_optimization"],
  },
  blog: {
    wantsBlog: "yes",
    blogContentWriter: "self",
    blogTopics: ["styling_tips", "behind_the_scenes", "sustainability"],
    blogFrequency: "twice_monthly",
  },
  navigation: {
    navigationStructure: "mega_menu",
    mainMenuItems: "Shop (with dropdown), Collections, About, Journal, Contact",
  },

  // PART 8: MARKETING & GROWTH
  emailMarketing: {
    wantsEmailCollection: "yes",
    emailCollectionMethods: ["popup", "footer", "checkout"],
    emailIncentive: "discount",
    emailIncentiveAmount: "10% off",
    emailPlatform: "Klaviyo",
    needsEmailSetupHelp: "integration_only",
    emailAutomations: ["welcome_series", "abandoned_cart", "post_purchase", "win_back"],
  },
  socialMedia: {
    socialMediaAccounts: ["instagram", "facebook", "pinterest", "tiktok"],
    instagramHandle: "@testcompanyjewelry",
    facebookPage: "facebook.com/testcompanyjewelry",
    tiktokHandle: "@testcompanyjewelry",
    pinterestProfile: "pinterest.com/testcompanyjewelry",
    youtubeChannel: "",
    twitterHandle: "",
    linkedinPage: "",
    socialIntegrations: ["instagram_feed", "facebook_pixel", "pinterest_tag"],
    socialCommerce: ["instagram_shopping", "facebook_shop"],
  },
  advertising: {
    paidAdvertising: ["google_ads", "facebook_ads", "instagram_ads", "pinterest_ads"],
    trackingPixels: ["facebook_pixel", "google_analytics", "pinterest_tag", "tiktok_pixel"],
  },
  seo: {
    seoImportance: "very_important",
    existingSeoWork: "basic",
    targetKeywords: "handmade jewelry, sustainable jewelry, artisan necklaces, eco-friendly earrings",
    needsSeoServices: "yes",
  },
  analytics: {
    hasGoogleAnalytics: "yes",
    hasSearchConsole: "yes",
    hasGoogleBusinessProfile: "yes",
    wantToTrack: ["traffic", "conversions", "revenue", "customer_behavior"],
  },

  // PART 9: INTEGRATIONS & TOOLS
  businessTools: {
    accountingTools: ["quickbooks"],
    accountingToolName: "QuickBooks Online",
    inventoryTools: ["spreadsheet"],
    inventoryToolName: "Google Sheets",
    posTools: [],
    posToolName: "",
    crmTools: ["klaviyo"],
    crmToolName: "Klaviyo",
    projectTools: ["asana"],
    communicationTools: ["slack", "gmail"],
  },
  requiredIntegrations: {
    mustIntegrateTools: "QuickBooks for accounting, Klaviyo for email",
    integrationSync: ["orders", "customers", "inventory"],
  },
  marketplaces: {
    sellOnMarketplaces: ["etsy"],
    marketplaceSync: "manual",
  },
  shippingSoftware: {
    shippingSoftware: ["shipstation"],
    thirdPartyLogistics: [],
  },
  otherIntegrations: {
    liveChatIntegrations: ["tidio"],
    reviewIntegrations: ["judge_me"],
    subscriptionIntegrations: [],
    loyaltyIntegrations: [],
    otherIntegrations: [],
  },

  // PART 10: LEGAL & COMPLIANCE
  businessRegistration: {
    businessRegistered: "yes",
    hasEin: "yes",
    hasBusinessBankAccount: "yes",
    hasBusinessInsurance: "yes",
  },
  industryCompliance: {
    industryRegulations: [],
    regulatedProducts: [],
  },
  privacyCompliance: {
    sellsToEurope: "yes",
    sellsToCalifornia: "yes",
    sellsToCanada: "yes",
    dataProtectionFeatures: ["gdpr_consent", "ccpa_compliance", "cookie_consent"],
  },
  accessibility: {
    wantsAccessibility: "yes",
    accessibilityRequirements: ["wcag_aa", "screen_reader", "keyboard_navigation"],
  },
  policyDocuments: {
    existingPolicies: ["privacy_policy", "terms_of_service"],
    needsPolicyHelp: "yes",
  },

  // PART 11: TIMELINE, BUDGET & PROCESS
  timeline: {
    launchTimeline: "2_3_months",
    specificDate: "April 1, 2025",
    timelineEvents: ["seasonal_launch"],
    timelineEventDetails: "Want to launch before Mother's Day rush",
    timelineFlexibility: "somewhat_flexible",
  },
  budget: {
    buildBudget: "10k_15k",
    budgetFlexibility: "flexible_for_value",
    awareOfOngoingCosts: "yes",
    monthlyBudget: "500_1000",
    additionalServicesBudget: ["seo", "email_setup", "content_writing"],
  },
  projectProcess: {
    decisionMaker: "self",
    decisionSpeed: "quick",
    involvementLevel: "collaborative",
    weeklyTimeCommitment: "5_10_hours",
    preferredCommunication: ["email", "video_calls"],
    updateFrequency: "weekly",
  },
  postLaunch: {
    websiteManager: "self",
    ongoingHelpNeeded: ["maintenance", "seo", "marketing"],
    needsTraining: "yes",
    trainingFormat: ["video_tutorials", "documentation"],
  },

  // PART 12: FINAL DETAILS
  domain: {
    hasDomain: "yes",
    domainName: "testcompanyjewelry.com",
    domainIdeas: "",
    domainRegistrar: "GoDaddy",
    hasDomainAccess: "yes",
  },
  hosting: {
    hasHosting: "no",
    hostingProvider: "",
    hasDomainEmail: "yes",
    emailProvider: "Google Workspace",
  },
  existingAssets: {
    brandingAssets: ["logo", "brand_colors", "fonts", "style_guide"],
    productAssets: ["photos", "descriptions", "pricing"],
    contentAssets: ["about_page", "faq"],
    technicalAssets: ["domain", "email"],
    otherAssets: ["social_media_accounts", "email_list"],
  },
  migration: {
    migrationNeeds: ["products", "customers", "orders", "reviews"],
  },
  finalQuestions: {
    biggestConcern: "Making sure the migration from Shopify goes smoothly without losing any customer data or SEO rankings",
    wouldMakeFailure: "A slow website, complicated checkout, or losing our existing customers",
    wouldMakeSuccess: "Beautiful design that reflects our brand, easy to manage, and increased conversion rate",
    anythingElse: "We have a pop-up shop coming in June, would love to have the site ready well before then. Also interested in eventually adding a wholesale portal.",
    questionsForUs: "How do you handle ongoing support after launch? What's your process for handling feedback and revisions?",
  },
};
