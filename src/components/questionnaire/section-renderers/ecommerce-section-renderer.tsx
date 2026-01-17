"use client";

import { UseFormReturn } from "react-hook-form";
import { EcommerceData } from "@/lib/ecommerce/ecommerce-schema";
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
} from "../sections";

interface EcommerceSectionRendererProps {
  section: string;
  form: UseFormReturn<EcommerceData>;
}

export function EcommerceSectionRenderer({ section, form }: EcommerceSectionRendererProps) {
  const sectionComponents: Record<string, React.ComponentType<{ form: UseFormReturn<EcommerceData> }>> = {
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
