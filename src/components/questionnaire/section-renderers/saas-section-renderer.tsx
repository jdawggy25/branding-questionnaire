"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";

// Shared sections
import {
  ContactInfoSection,
  BrandingSection,
  DesignStyleSection,
  SocialMediaSection,
  TimelineSection,
  ProjectProcessSection,
  DomainSection,
  FinalQuestionsSection,
} from "../sections";

// SaaS-specific sections
import {
  SaasAboutSection,
  SaasProductSection,
  SaasGoalsSection,
  SaasPricingSection,
  SaasFeaturesSection,
  SaasHomepageSection,
  SaasPagesSection,
} from "../sections/saas";

interface SaasSectionRendererProps {
  section: string;
  form: UseFormReturn<SaasData>;
}

export function SaasSectionRenderer({ section, form }: SaasSectionRendererProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sectionComponents: Record<string, React.ComponentType<{ form: UseFormReturn<any> }>> = {
    // Shared sections
    contactInfo: ContactInfoSection,
    branding: BrandingSection,
    designStyle: DesignStyleSection,
    socialMedia: SocialMediaSection,
    timeline: TimelineSection,
    projectProcess: ProjectProcessSection,
    domain: DomainSection,
    finalQuestions: FinalQuestionsSection,

    // SaaS-specific sections
    saasAbout: SaasAboutSection,
    saasProduct: SaasProductSection,
    saasGoals: SaasGoalsSection,
    saasPricing: SaasPricingSection,
    saasFeatures: SaasFeaturesSection,
    saasHomepage: SaasHomepageSection,
    saasPages: SaasPagesSection,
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
