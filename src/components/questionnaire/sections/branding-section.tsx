"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function BrandingSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you have a logo?">
        <Select
          value={watch("branding.hasLogo") || ""}
          onChange={(e) => setValue("branding.hasLogo", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_professional">Yes, professionally designed</option>
          <option value="yes_basic">Yes, but basic/DIY</option>
          <option value="in_progress">Currently being designed</option>
          <option value="need_one">Need one designed</option>
          <option value="no">No and don't need one yet</option>
        </Select>
      </FormField>

      {(watch("branding.hasLogo") === "yes_professional" ||
        watch("branding.hasLogo") === "yes_basic") && (
        <>
          <FormField label="Logo File Formats Available">
            <CheckboxGroup
              options={[
                { value: "png", label: "PNG" },
                { value: "jpg", label: "JPG" },
                { value: "svg", label: "SVG (vector)" },
                { value: "ai", label: "AI (Illustrator)" },
                { value: "eps", label: "EPS" },
                { value: "pdf", label: "PDF" },
              ]}
              value={watch("branding.logoFormats") || []}
              onChange={(values) => setValue("branding.logoFormats", values)}
              columns={3}
            />
          </FormField>

          <FormField label="Logo Versions Available">
            <CheckboxGroup
              options={[
                { value: "full_color", label: "Full color" },
                { value: "single_color", label: "Single color" },
                { value: "white", label: "White/reversed" },
                { value: "black", label: "Black" },
                { value: "horizontal", label: "Horizontal layout" },
                { value: "stacked", label: "Stacked/vertical layout" },
                { value: "icon_only", label: "Icon/mark only" },
              ]}
              value={watch("branding.logoVersions") || []}
              onChange={(values) => setValue("branding.logoVersions", values)}
              columns={2}
            />
          </FormField>
        </>
      )}

      <FormField label="Do you have established brand colors?">
        <Select
          value={watch("branding.hasBrandColors") || ""}
          onChange={(e) => setValue("branding.hasBrandColors", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_defined">Yes, clearly defined</option>
          <option value="yes_loose">Yes, but loosely defined</option>
          <option value="no">No, open to suggestions</option>
        </Select>
      </FormField>

      {(watch("branding.hasBrandColors") === "yes_defined" ||
        watch("branding.hasBrandColors") === "yes_loose") && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <FormField label="Primary Color">
              <Input
                placeholder="#3B82F6 or 'Navy Blue'"
                {...register("branding.primaryColor")}
              />
            </FormField>
            <FormField label="Secondary Color">
              <Input
                placeholder="#10B981 or 'Forest Green'"
                {...register("branding.secondaryColor")}
              />
            </FormField>
            <FormField label="Accent Color">
              <Input
                placeholder="#F59E0B or 'Gold'"
                {...register("branding.accentColor")}
              />
            </FormField>
          </div>
          <FormField label="Additional Colors">
            <Input
              placeholder="Any other brand colors..."
              {...register("branding.additionalColors")}
            />
          </FormField>
        </div>
      )}

      <FormField label="Do you have specific brand fonts?">
        <Select
          value={watch("branding.hasBrandFonts") || ""}
          onChange={(e) => setValue("branding.hasBrandFonts", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="no">No, open to suggestions</option>
        </Select>
      </FormField>

      {watch("branding.hasBrandFonts") === "yes" && (
        <FormField label="Font Names">
          <Input
            placeholder="Montserrat, Open Sans, etc."
            {...register("branding.brandFonts")}
          />
        </FormField>
      )}

      <FormField label="Do you have a brand style guide?">
        <Select
          value={watch("branding.hasStyleGuide") || ""}
          onChange={(e) => setValue("branding.hasStyleGuide", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_comprehensive">Yes, comprehensive guide</option>
          <option value="yes_basic">Yes, basic guidelines</option>
          <option value="no">No style guide</option>
        </Select>
      </FormField>
    </div>
  );
}
