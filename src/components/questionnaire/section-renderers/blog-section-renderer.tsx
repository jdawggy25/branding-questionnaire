"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";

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

// Blog-specific sections
import {
  BlogAboutSection,
  BlogGoalsSection,
  ContentStrategySection,
  BlogFeaturesSection,
  BlogMonetizationSection,
  BlogHomepageSection,
  BlogPagesSection,
} from "../sections/blog";

interface BlogSectionRendererProps {
  section: string;
  form: UseFormReturn<BlogData>;
}

export function BlogSectionRenderer({ section, form }: BlogSectionRendererProps) {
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

    // Blog-specific sections
    blogAbout: BlogAboutSection,
    blogGoals: BlogGoalsSection,
    contentStrategy: ContentStrategySection,
    blogFeatures: BlogFeaturesSection,
    blogMonetization: BlogMonetizationSection,
    blogHomepage: BlogHomepageSection,
    blogPages: BlogPagesSection,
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
