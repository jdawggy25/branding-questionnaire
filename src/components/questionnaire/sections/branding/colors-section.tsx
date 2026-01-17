"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ColorsSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function ColorsSection({ form }: ColorsSectionProps) {
  const { register, watch, setValue } = form;
  const hasColors = watch("colors.hasColors");

  return (
    <div className="space-y-6">
      <FormField label="Do you have brand colors?">
        <Select
          value={hasColors || ""}
          onChange={(e) => setValue("colors.hasColors", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes, I have specific colors</option>
          <option value="no">No, I need help choosing</option>
        </Select>
      </FormField>

      {hasColors === "yes" && (
        <div className="space-y-4">
          <p className="text-sm text-white/50">Enter your color hex codes (e.g., #1873FA)</p>
          <div className="grid grid-cols-3 gap-4">
            <FormField label="Primary Color">
              <Input {...register("colors.colorHex1")} placeholder="#000000" />
            </FormField>
            <FormField label="Secondary Color">
              <Input {...register("colors.colorHex2")} placeholder="#000000" />
            </FormField>
            <FormField label="Accent Color">
              <Input {...register("colors.colorHex3")} placeholder="#000000" />
            </FormField>
          </div>
        </div>
      )}

      {hasColors === "no" && (
        <FormField label="Describe the colors you want">
          <Textarea
            {...register("colors.colorDescription")}
            placeholder="e.g., I want blues and greens, something professional but not boring..."
            rows={3}
          />
        </FormField>
      )}

      <FormField label="Any colors to avoid?">
        <Input
          {...register("colors.colorsToAvoid")}
          placeholder="e.g., No pink, no orange..."
        />
      </FormField>
    </div>
  );
}
