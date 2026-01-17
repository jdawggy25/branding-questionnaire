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

export function PortfolioAboutSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField
        label="What's Your Professional Title?"
        description="How do you describe what you do?"
      >
        <Input
          placeholder="Photographer, Graphic Designer, Illustrator, etc."
          {...register("portfolioAbout.professionalTitle")}
        />
      </FormField>

      <FormField label="Areas of Specialization">
        <CheckboxGroup
          options={[
            { value: "photography", label: "Photography" },
            { value: "graphic_design", label: "Graphic Design" },
            { value: "web_design", label: "Web Design" },
            { value: "ui_ux", label: "UI/UX Design" },
            { value: "illustration", label: "Illustration" },
            { value: "branding", label: "Branding & Identity" },
            { value: "motion", label: "Motion Graphics / Video" },
            { value: "3d", label: "3D Design" },
            { value: "fine_art", label: "Fine Art" },
            { value: "architecture", label: "Architecture" },
            { value: "interior", label: "Interior Design" },
            { value: "other", label: "Other" },
          ]}
          value={watch("portfolioAbout.specializations") || []}
          onChange={(values) => setValue("portfolioAbout.specializations", values)}
          columns={2}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Years of Experience">
          <Select
            value={watch("portfolioAbout.yearsExperience") || ""}
            onChange={(e) => setValue("portfolioAbout.yearsExperience", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="0_2">0-2 years</option>
            <option value="3_5">3-5 years</option>
            <option value="6_10">6-10 years</option>
            <option value="10_plus">10+ years</option>
          </Select>
        </FormField>

        <FormField label="Work Style">
          <Select
            value={watch("portfolioAbout.workStyle") || ""}
            onChange={(e) => setValue("portfolioAbout.workStyle", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="freelance">Freelance / Solo</option>
            <option value="studio">Studio / Small Team</option>
            <option value="agency">Agency</option>
            <option value="in_house">In-house (Side Portfolio)</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Types of Clients You Work With">
        <CheckboxGroup
          options={[
            { value: "individuals", label: "Individuals / Personal" },
            { value: "small_business", label: "Small Businesses" },
            { value: "startups", label: "Startups" },
            { value: "corporate", label: "Corporate / Enterprise" },
            { value: "agencies", label: "Agencies" },
            { value: "nonprofits", label: "Non-profits" },
            { value: "editorial", label: "Editorial / Publications" },
          ]}
          value={watch("portfolioAbout.clientTypes") || []}
          onChange={(values) => setValue("portfolioAbout.clientTypes", values)}
          columns={2}
        />
      </FormField>

      <FormField
        label="Services You Offer"
        description="Describe the services you provide to clients"
      >
        <Textarea
          placeholder="Wedding photography, brand identity design, website design..."
          rows={3}
          {...register("portfolioAbout.servicesOffered")}
        />
      </FormField>

      <FormField label="Current Website (if any)">
        <Input
          placeholder="https://yoursite.com"
          {...register("portfolioAbout.currentWebsite")}
        />
      </FormField>

      <FormField label="What do you like about your current site?">
        <Textarea
          placeholder="Clean design, easy to update..."
          rows={3}
          {...register("portfolioAbout.websiteLikes")}
        />
      </FormField>

      <FormField label="What problems are you experiencing?">
        <Textarea
          placeholder="Outdated design, hard to update, doesn't represent my work well..."
          rows={3}
          {...register("portfolioAbout.websiteProblems")}
        />
      </FormField>
    </div>
  );
}
