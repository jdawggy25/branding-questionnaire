"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";

import {
  BasicsSection,
  LogoSection,
  ColorsSection,
  TypographySection,
  PersonalitySection,
  InspirationSection,
  DeliverablesSection,
} from "../sections/branding";

interface BrandingSectionRendererProps {
  section: string;
  form: UseFormReturn<BrandingData>;
}

export function BrandingSectionRenderer({ section, form }: BrandingSectionRendererProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const sectionComponents: Record<string, React.ComponentType<{ form: UseFormReturn<any> }>> = {
    basics: BasicsSection,
    logo: LogoSection,
    colors: ColorsSection,
    typography: TypographySection,
    personality: PersonalitySection,
    inspiration: InspirationSection,
    deliverables: DeliverablesSection,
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
