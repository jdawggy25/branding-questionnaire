"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";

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

// Portfolio-specific sections
import {
  PortfolioAboutSection,
  PortfolioGoalsSection,
  PortfolioWorkSection,
  PortfolioTestimonialsSection,
  PortfolioHomepageSection,
  PortfolioPagesSection,
  PortfolioContactSection,
} from "../sections/portfolio";

interface PortfolioSectionRendererProps {
  section: string;
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioSectionRenderer({ section, form }: PortfolioSectionRendererProps) {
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

    // Portfolio-specific sections
    portfolioAbout: PortfolioAboutSection,
    portfolioGoals: PortfolioGoalsSection,
    portfolioWork: PortfolioWorkSection,
    portfolioTestimonials: PortfolioTestimonialsSection,
    portfolioHomepage: PortfolioHomepageSection,
    portfolioPages: PortfolioPagesSection,
    portfolioContact: PortfolioContactSection,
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
