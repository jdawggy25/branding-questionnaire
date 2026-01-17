"use client";

import { UseFormReturn } from "react-hook-form";
import { PortfolioData } from "@/lib/portfolio/portfolio-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<PortfolioData>;
}

export function PortfolioWorkSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What types of projects will you showcase?">
        <CheckboxGroup
          options={[
            { value: "photography", label: "Photography" },
            { value: "web_design", label: "Web Design" },
            { value: "branding", label: "Branding / Identity" },
            { value: "print", label: "Print Design" },
            { value: "illustration", label: "Illustration" },
            { value: "ui_ux", label: "UI/UX Design" },
            { value: "motion", label: "Motion / Video" },
            { value: "3d", label: "3D Work" },
            { value: "art", label: "Fine Art" },
            { value: "mixed", label: "Mixed Media" },
          ]}
          value={watch("portfolioWork.projectTypes") || []}
          onChange={(values) => setValue("portfolioWork.projectTypes", values)}
          columns={2}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="How many projects to showcase?">
          <Select
            value={watch("portfolioWork.totalProjects") || ""}
            onChange={(e) => setValue("portfolioWork.totalProjects", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="5_10">5-10 projects</option>
            <option value="10_20">10-20 projects</option>
            <option value="20_50">20-50 projects</option>
            <option value="50_plus">50+ projects</option>
          </Select>
        </FormField>

        <FormField label="How many to feature on homepage?">
          <Select
            value={watch("portfolioWork.featuredProjects") || ""}
            onChange={(e) => setValue("portfolioWork.featuredProjects", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="3">3 projects</option>
            <option value="6">6 projects</option>
            <option value="9">9 projects</option>
            <option value="12">12+ projects</option>
          </Select>
        </FormField>
      </div>

      <FormField
        label="How should projects be organized?"
        description="Categories or filters for your work"
      >
        <Textarea
          placeholder="By type (branding, web, print), by industry (tech, fashion, food), by year..."
          rows={2}
          {...register("portfolioWork.projectCategories")}
        />
      </FormField>

      <FormField label="Gallery/Grid Style Preference">
        <Select
          value={watch("portfolioWork.galleryStyle") || ""}
          onChange={(e) => setValue("portfolioWork.galleryStyle", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="grid">Uniform Grid</option>
          <option value="masonry">Masonry (Pinterest-style)</option>
          <option value="carousel">Horizontal Carousel</option>
          <option value="fullscreen">Full-screen Slides</option>
          <option value="mixed">Mixed Sizes</option>
        </Select>
      </FormField>

      <FormField label="Do you need detailed case studies?">
        <Select
          value={watch("portfolioWork.caseStudiesNeeded") || ""}
          onChange={(e) => setValue("portfolioWork.caseStudiesNeeded", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, for all/most projects</option>
          <option value="some">Yes, for selected projects</option>
          <option value="no">No, just images/galleries</option>
        </Select>
      </FormField>

      <FormField label="What details to include for each project?">
        <CheckboxGroup
          options={[
            { value: "title", label: "Project Title" },
            { value: "client", label: "Client Name" },
            { value: "date", label: "Date / Year" },
            { value: "category", label: "Category / Type" },
            { value: "description", label: "Project Description" },
            { value: "challenge", label: "Challenge / Brief" },
            { value: "solution", label: "Solution / Approach" },
            { value: "results", label: "Results / Outcome" },
            { value: "testimonial", label: "Client Testimonial" },
            { value: "credits", label: "Team Credits" },
            { value: "tools", label: "Tools Used" },
            { value: "link", label: "External Link" },
          ]}
          value={watch("portfolioWork.projectDetails") || []}
          onChange={(values) => setValue("portfolioWork.projectDetails", values)}
          columns={2}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Do you have project images ready?">
          <Select
            value={watch("portfolioWork.hasProjectImages") || ""}
            onChange={(e) => setValue("portfolioWork.hasProjectImages", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="yes">Yes, all ready to go</option>
            <option value="some">Some ready, need to create more</option>
            <option value="no">Need to create/photograph</option>
          </Select>
        </FormField>

        <FormField label="Include video content?">
          <Select
            value={watch("portfolioWork.videoShowcase") || ""}
            onChange={(e) => setValue("portfolioWork.videoShowcase", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
            <option value="maybe">Maybe in the future</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Show before/after comparisons?">
        <Select
          value={watch("portfolioWork.beforeAfterImages") || ""}
          onChange={(e) => setValue("portfolioWork.beforeAfterImages", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, with slider</option>
          <option value="side_by_side">Yes, side by side</option>
          <option value="no">No</option>
        </Select>
      </FormField>
    </div>
  );
}
