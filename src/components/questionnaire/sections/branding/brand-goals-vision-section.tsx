"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";

interface BrandGoalsVisionSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BrandGoalsVisionSection({ form }: BrandGoalsVisionSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <FormField label="What is your brand's mission statement?">
        <Textarea
          {...register("brandGoalsVision.brandMission")}
          placeholder="Why does your brand exist? What problem do you solve? e.g., 'To empower small businesses with affordable design solutions'"
          rows={3}
        />
      </FormField>

      <FormField label="What is your brand's vision?">
        <Textarea
          {...register("brandGoalsVision.brandVision")}
          placeholder="Where do you see your brand in 5-10 years? What impact do you want to make?"
          rows={3}
        />
      </FormField>

      <FormField label="Do you have any tagline ideas?">
        <Textarea
          {...register("brandGoalsVision.taglineIdeas")}
          placeholder="Any slogans or catchphrases you've considered? (We can also create these for you)"
          rows={2}
        />
      </FormField>

      <FormField label="What is your brand promise?">
        <Textarea
          {...register("brandGoalsVision.brandPromise")}
          placeholder="What can customers always expect from your brand? What do you guarantee?"
          rows={3}
        />
      </FormField>

      <FormField label="What are your short-term brand goals? (6-12 months)">
        <Textarea
          {...register("brandGoalsVision.shortTermGoals")}
          placeholder="e.g., Increase brand recognition, launch new product line, enter new market..."
          rows={3}
        />
      </FormField>

      <FormField label="What are your long-term brand goals? (2-5 years)">
        <Textarea
          {...register("brandGoalsVision.longTermGoals")}
          placeholder="e.g., Become market leader, expand internationally, be recognized as premium brand..."
          rows={3}
        />
      </FormField>

      <FormField label="How will you measure brand success?">
        <Textarea
          {...register("brandGoalsVision.brandSuccess")}
          placeholder="e.g., Brand awareness surveys, customer loyalty, social media following, revenue growth..."
          rows={3}
        />
      </FormField>

      <FormField label="What emotional response do you want customers to have?">
        <Textarea
          {...register("brandGoalsVision.emotionalResponse")}
          placeholder="How should people feel when they interact with your brand? e.g., Excited, Reassured, Inspired, Confident..."
          rows={3}
        />
      </FormField>

      <FormField label="How do you want to be perceived in the market?">
        <Textarea
          {...register("brandGoalsVision.brandPerception")}
          placeholder="What reputation do you want to build? How should people describe you to others?"
          rows={3}
        />
      </FormField>
    </div>
  );
}
