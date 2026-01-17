"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import {
  ContactInfoSection,
  AboutBusinessSection,
  BusinessModelSection,
  GoalsSection,
  ProductTypesSection,
  ProductInventorySection,
  InventoryManagementSection,
  ProductContentSection,
  SpecialProductFeaturesSection,
  PricingStructureSection,
  DiscountsSection,
  PaymentMethodsSection,
  CurrencySection,
  ShippingLocationsSection,
  ShippingMethodsSection,
  FulfillmentSection,
  CustomerAccountsSection,
  ReviewsSection,
  LoyaltySection,
  BrandingSection,
  DesignStyleSection,
  HomepageSection,
  EssentialPagesSection,
  EmailMarketingSection,
  SocialMediaSection,
  BusinessToolsSection,
  BusinessRegistrationSection,
  TimelineSection,
  ProjectProcessSection,
  DomainSection,
  FinalQuestionsSection,
} from "./sections";

interface SectionRendererProps {
  section: string;
  form: UseFormReturn<QuestionnaireData>;
}

export function SectionRenderer({ section, form }: SectionRendererProps) {
  const sectionComponents: Record<string, React.ComponentType<{ form: UseFormReturn<QuestionnaireData> }>> = {
    contactInfo: ContactInfoSection,
    aboutBusiness: AboutBusinessSection,
    businessModel: BusinessModelSection,
    goals: GoalsSection,
    productTypes: ProductTypesSection,
    productInventory: ProductInventorySection,
    inventoryManagement: InventoryManagementSection,
    productContent: ProductContentSection,
    specialProductFeatures: SpecialProductFeaturesSection,
    pricingStructure: PricingStructureSection,
    discounts: DiscountsSection,
    paymentMethods: PaymentMethodsSection,
    currency: CurrencySection,
    shippingLocations: ShippingLocationsSection,
    shippingMethods: ShippingMethodsSection,
    fulfillment: FulfillmentSection,
    customerAccounts: CustomerAccountsSection,
    reviews: ReviewsSection,
    loyalty: LoyaltySection,
    branding: BrandingSection,
    designStyle: DesignStyleSection,
    homepage: HomepageSection,
    essentialPages: EssentialPagesSection,
    emailMarketing: EmailMarketingSection,
    socialMedia: SocialMediaSection,
    businessTools: BusinessToolsSection,
    businessRegistration: BusinessRegistrationSection,
    timeline: TimelineSection,
    projectProcess: ProjectProcessSection,
    domain: DomainSection,
    finalQuestions: FinalQuestionsSection,
  };

  const SectionComponent = sectionComponents[section];

  if (!SectionComponent) {
    return (
      <div className="text-center py-8 text-[var(--foreground-muted)]">
        Section not found: {section}
      </div>
    );
  }

  return <SectionComponent form={form} />;
}
