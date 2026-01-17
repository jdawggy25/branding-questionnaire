"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface ColorsTypographySectionProps {
  form: UseFormReturn<BrandingData>;
}

export function ColorsTypographySection({ form }: ColorsTypographySectionProps) {
  const { register, watch, setValue } = form;
  const hasColorPreference = watch("colorsTypography.hasColorPreference");
  const hasTypographyPreference = watch("colorsTypography.hasTypographyPreference");

  return (
    <div className="space-y-6">
      <FormField label="Do you have specific color preferences for your brand?">
        <Select {...register("colorsTypography.hasColorPreference")}>
          <option value="">Select...</option>
          <option value="yes-specific">Yes, I have specific colors in mind</option>
          <option value="yes-general">Yes, I have a general direction</option>
          <option value="open">I'm open to suggestions</option>
          <option value="keep">I want to keep my existing colors</option>
        </Select>
      </FormField>

      {(hasColorPreference === "yes-general" || hasColorPreference === "open") && (
        <FormField label="What colors are you drawn to?">
          <CheckboxGroup
            options={[
              { value: "blue", label: "Blue - Trust, stability" },
              { value: "green", label: "Green - Growth, nature" },
              { value: "red", label: "Red - Energy, passion" },
              { value: "orange", label: "Orange - Creativity, warmth" },
              { value: "yellow", label: "Yellow - Optimism, clarity" },
              { value: "purple", label: "Purple - Luxury, creativity" },
              { value: "pink", label: "Pink - Playful, feminine" },
              { value: "black", label: "Black - Sophisticated, powerful" },
              { value: "white", label: "White - Clean, minimal" },
              { value: "gray", label: "Gray - Professional, neutral" },
              { value: "gold", label: "Gold - Premium, success" },
              { value: "earth", label: "Earth tones - Natural, organic" },
            ]}
            value={watch("colorsTypography.preferredColors") || []}
            onChange={(values) => setValue("colorsTypography.preferredColors", values)}
            columns={3}
          />
        </FormField>
      )}

      <FormField label="Are there any colors you want to AVOID?">
        <CheckboxGroup
          options={[
            { value: "blue", label: "Blue" },
            { value: "green", label: "Green" },
            { value: "red", label: "Red" },
            { value: "orange", label: "Orange" },
            { value: "yellow", label: "Yellow" },
            { value: "purple", label: "Purple" },
            { value: "pink", label: "Pink" },
            { value: "black", label: "Black" },
            { value: "brown", label: "Brown" },
            { value: "none", label: "No restrictions" },
          ]}
          value={watch("colorsTypography.avoidColors") || []}
          onChange={(values) => setValue("colorsTypography.avoidColors", values)}
          columns={3}
        />
      </FormField>

      <FormField label="What emotions or feelings should your colors evoke?">
        <Textarea
          {...register("colorsTypography.colorMeaning")}
          placeholder="e.g., Trustworthy and professional, Energetic and fun, Calm and peaceful..."
          rows={2}
        />
      </FormField>

      {hasColorPreference === "yes-specific" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField label="Primary color (hex)">
            <Input
              {...register("colorsTypography.primaryColorHex")}
              placeholder="#000000"
            />
          </FormField>
          <FormField label="Secondary color (hex)">
            <Input
              {...register("colorsTypography.secondaryColorHex")}
              placeholder="#000000"
            />
          </FormField>
          <FormField label="Accent color (hex)">
            <Input
              {...register("colorsTypography.accentColorHex")}
              placeholder="#000000"
            />
          </FormField>
        </div>
      )}

      <div className="pt-6 border-t border-white/10">
        <FormField label="What typography style fits your brand?">
          <CheckboxGroup
            options={[
              { value: "serif", label: "Serif - Traditional, trustworthy" },
              { value: "sans-serif", label: "Sans-serif - Modern, clean" },
              { value: "script", label: "Script - Elegant, personal" },
              { value: "display", label: "Display - Bold, attention-grabbing" },
              { value: "handwritten", label: "Handwritten - Casual, authentic" },
              { value: "geometric", label: "Geometric - Contemporary, tech" },
              { value: "slab", label: "Slab serif - Strong, confident" },
            ]}
            value={watch("colorsTypography.typographyStyle") || []}
            onChange={(values) => setValue("colorsTypography.typographyStyle", values)}
            columns={2}
          />
        </FormField>

        <FormField label="What personality should your fonts convey?">
          <Textarea
            {...register("colorsTypography.fontPersonality")}
            placeholder="e.g., Professional and authoritative, Friendly and approachable, Bold and innovative..."
            rows={2}
          />
        </FormField>

        <FormField label="Do you have specific font preferences?">
          <Select {...register("colorsTypography.hasTypographyPreference")}>
            <option value="">Select...</option>
            <option value="yes">Yes, I have specific fonts in mind</option>
            <option value="general">I have general preferences</option>
            <option value="open">I'm open to suggestions</option>
            <option value="keep">I want to keep my existing fonts</option>
          </Select>
        </FormField>

        {hasTypographyPreference === "yes" && (
          <FormField label="What fonts would you like to use?">
            <Textarea
              {...register("colorsTypography.preferredFonts")}
              placeholder="e.g., Montserrat for headings, Open Sans for body text..."
              rows={2}
            />
          </FormField>
        )}
      </div>
    </div>
  );
}
