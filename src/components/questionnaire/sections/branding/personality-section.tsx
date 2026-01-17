"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface PersonalitySectionProps {
  form: UseFormReturn<BrandingData>;
}

export function PersonalitySection({ form }: PersonalitySectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="3-5 words that describe your brand">
        <Input
          {...register("personality.brandWords")}
          placeholder="e.g., Bold, innovative, trustworthy"
        />
      </FormField>

      <FormField label="3 words your brand is NOT">
        <Input
          {...register("personality.brandNotWords")}
          placeholder="e.g., Boring, cheap, corporate"
        />
      </FormField>

      <FormField label="Brand mood">
        <CheckboxGroup
          options={[
            { value: "energetic", label: "Energetic" },
            { value: "calm", label: "Calm" },
            { value: "luxurious", label: "Luxurious" },
            { value: "friendly", label: "Friendly" },
            { value: "professional", label: "Professional" },
            { value: "innovative", label: "Innovative" },
            { value: "trustworthy", label: "Trustworthy" },
            { value: "bold", label: "Bold" },
            { value: "playful", label: "Playful" },
            { value: "sophisticated", label: "Sophisticated" },
          ]}
          value={watch("personality.brandMood") || []}
          onChange={(values) => setValue("personality.brandMood", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
