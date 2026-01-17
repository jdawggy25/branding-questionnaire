"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";

// Shared sections
import {
  ContactInfoSection,
  FinalQuestionsSection,
} from "../sections";

// Branding-specific sections
import {
  BusinessOverviewSection,
  TargetAudienceSection,
  CompetitiveLandscapeSection,
  BrandValuesVoiceSection,
  BrandGoalsVisionSection,
  CurrentBrandAssetsSection,
  ColorsTypographySection,
  DesignInspirationSection,
  BrandDeliverablesSection,
  BrandUsageSection,
  BrandingTimelineBudgetSection,
} from "../sections/branding";

interface BrandingSectionRendererProps {
  section: string;
  form: UseFormReturn<BrandingData>;
}

export function BrandingSectionRenderer({ section, form }: BrandingSectionRendererProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sectionComponents: Record<string, React.ComponentType<{ form: UseFormReturn<any> }>> = {
    // Shared sections
    contactInfo: ContactInfoSection,
    finalQuestions: FinalQuestionsSection,

    // Branding-specific sections
    businessOverview: BusinessOverviewSection,
    targetAudience: TargetAudienceSection,
    competitiveLandscape: CompetitiveLandscapeSection,
    brandValuesVoice: BrandValuesVoiceSection,
    brandGoalsVision: BrandGoalsVisionSection,
    currentBrandAssets: CurrentBrandAssetsSection,
    colorsTypography: ColorsTypographySection,
    designInspiration: DesignInspirationSection,
    brandDeliverables: BrandDeliverablesSection,
    brandUsage: BrandUsageSection,
    brandingTimelineBudget: BrandingTimelineBudgetSection,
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
