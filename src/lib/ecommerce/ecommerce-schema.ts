// E-commerce questionnaire schema
// Re-exports the full questionnaire schema for e-commerce sites

export {
  questionnaireSchema as ecommerceSchema,
  defaultQuestionnaireValues as defaultEcommerceValues,
  type QuestionnaireData as EcommerceData,
} from "../questionnaire-schema";

// Re-export all individual section schemas for flexibility
export {
  contactInfoSchema,
  aboutBusinessSchema,
  businessModelSchema,
  goalsSchema,
  productTypesSchema,
  productInventorySchema,
  inventoryManagementSchema,
  productContentSchema,
  specialProductFeaturesSchema,
  pricingStructureSchema,
  discountsSchema,
  paymentMethodsSchema,
  currencySchema,
  shippingLocationsSchema,
  shippingMethodsSchema,
  fulfillmentSchema,
  customerAccountsSchema,
  reviewsSchema,
  loyaltySchema,
  brandingSchema,
  designStyleSchema,
  homepageSchema,
  essentialPagesSchema,
  emailMarketingSchema,
  socialMediaSchema,
  businessToolsSchema,
  businessRegistrationSchema,
  timelineSchema,
  projectProcessSchema,
  domainSchema,
  finalQuestionsSchema,
} from "../questionnaire-schema";
