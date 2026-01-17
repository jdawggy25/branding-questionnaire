"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface TypographySectionProps {
  form: UseFormReturn<BrandingData>;
}

export function TypographySection({ form }: TypographySectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Font style">
        <CheckboxGroup
          options={[
            { value: "serif", label: "Serif (classic, with feet)" },
            { value: "sans-serif", label: "Sans-serif (clean, modern)" },
            { value: "script", label: "Script (handwritten)" },
            { value: "display", label: "Display (decorative)" },
          ]}
          value={watch("typography.fontStyle") || []}
          onChange={(values) => setValue("typography.fontStyle", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Font mood">
        <CheckboxGroup
          options={[
            { value: "modern", label: "Modern" },
            { value: "classic", label: "Classic" },
            { value: "playful", label: "Playful" },
            { value: "professional", label: "Professional" },
            { value: "elegant", label: "Elegant" },
            { value: "bold", label: "Bold" },
            { value: "friendly", label: "Friendly" },
            { value: "minimal", label: "Minimal" },
          ]}
          value={watch("typography.fontMood") || []}
          onChange={(values) => setValue("typography.fontMood", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
