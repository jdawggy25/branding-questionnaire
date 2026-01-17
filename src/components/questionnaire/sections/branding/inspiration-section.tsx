"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface InspirationSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function InspirationSection({ form }: InspirationSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Brands you like (1-3)">
        <Input
          {...register("inspiration.brandsYouLike")}
          placeholder="e.g., Apple, Nike, Airbnb"
        />
      </FormField>

      <FormField label="What do you like about them?">
        <Textarea
          {...register("inspiration.whyLike")}
          placeholder="e.g., Clean design, bold colors..."
          rows={2}
        />
      </FormField>

      <FormField label="Brands you DON'T want to look like">
        <Input
          {...register("inspiration.brandsToAvoid")}
          placeholder="e.g., Walmart, generic clip art brands..."
        />
      </FormField>

      <FormField label="Overall style">
        <CheckboxGroup
          options={[
            { value: "minimalist", label: "Minimalist" },
            { value: "bold", label: "Bold" },
            { value: "vintage", label: "Vintage" },
            { value: "modern", label: "Modern" },
            { value: "elegant", label: "Elegant" },
            { value: "rustic", label: "Rustic" },
            { value: "corporate", label: "Corporate" },
            { value: "artistic", label: "Artistic" },
            { value: "luxury", label: "Luxury" },
            { value: "organic", label: "Organic" },
          ]}
          value={watch("inspiration.overallStyle") || []}
          onChange={(values) => setValue("inspiration.overallStyle", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
