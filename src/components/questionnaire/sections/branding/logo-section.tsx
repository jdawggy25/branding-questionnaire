"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface LogoSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function LogoSection({ form }: LogoSectionProps) {
  const { register, watch, setValue } = form;
  const hasLogo = watch("logo.hasLogo");

  return (
    <div className="space-y-6">
      <FormField label="Do you have an existing logo?">
        <Select
          value={hasLogo || ""}
          onChange={(e) => setValue("logo.hasLogo", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      {hasLogo === "yes" && (
        <FormField label="What do you like/dislike about it?">
          <Textarea
            {...register("logo.logoFeedback")}
            placeholder="Tell us what works and what doesn't..."
            rows={2}
          />
        </FormField>
      )}

      <FormField label="Logo type">
        <CheckboxGroup
          options={[
            { value: "wordmark", label: "Wordmark (text only)" },
            { value: "icon", label: "Icon/Symbol" },
            { value: "combination", label: "Text + Icon" },
            { value: "lettermark", label: "Initials" },
            { value: "emblem", label: "Emblem" },
            { value: "abstract", label: "Abstract shape" },
          ]}
          value={watch("logo.logoType") || []}
          onChange={(values) => setValue("logo.logoType", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Logo style">
        <CheckboxGroup
          options={[
            { value: "minimalist", label: "Minimalist" },
            { value: "bold", label: "Bold" },
            { value: "classic", label: "Classic" },
            { value: "modern", label: "Modern" },
            { value: "playful", label: "Playful" },
            { value: "elegant", label: "Elegant" },
            { value: "vintage", label: "Vintage" },
            { value: "geometric", label: "Geometric" },
          ]}
          value={watch("logo.logoStyle") || []}
          onChange={(values) => setValue("logo.logoStyle", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
