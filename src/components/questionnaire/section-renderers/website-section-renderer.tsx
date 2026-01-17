"use client";

import { UseFormReturn } from "react-hook-form";
import { WebsiteData } from "@/lib/website/website-schema";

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

// Website-specific sections
import {
  WebsiteAboutSection,
  WebsiteGoalsSection,
  WebsitePagesSection,
  WebsiteFeaturesSection,
} from "../sections/website";

interface WebsiteSectionRendererProps {
  section: string;
  form: UseFormReturn<WebsiteData>;
}

export function WebsiteSectionRenderer({ section, form }: WebsiteSectionRendererProps) {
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

    // Website-specific sections
    websiteAbout: WebsiteAboutSection,
    websiteGoals: WebsiteGoalsSection,
    websitePages: WebsitePagesSection,
    websiteFeatures: WebsiteFeaturesSection,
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
