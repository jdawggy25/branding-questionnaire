"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import {
  ShortContactInfoSection,
  ShortBusinessProductsSection,
  ShortBrandingDesignSection,
  ShortTimelineBudgetSection,
  ShortFinalQuestionsSection,
} from "./sections/short";

interface ShortSectionRendererProps {
  section: string;
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortSectionRenderer({ section, form }: ShortSectionRendererProps) {
  const sectionComponents: Record<
    string,
    React.ComponentType<{ form: UseFormReturn<ShortQuestionnaireData> }>
  > = {
    contactInfo: ShortContactInfoSection,
    businessProducts: ShortBusinessProductsSection,
    brandingDesign: ShortBrandingDesignSection,
    timelineBudget: ShortTimelineBudgetSection,
    finalQuestions: ShortFinalQuestionsSection,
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
