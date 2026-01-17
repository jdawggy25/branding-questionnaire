"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface ShortSectionProps {
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortBrandingDesignSection({ form }: ShortSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Do you have a logo?">
        <Select
          value={watch("brandingDesign.hasLogo") || ""}
          onChange={(e) => setValue("brandingDesign.hasLogo", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="yes_professional">Yes, professionally designed</option>
          <option value="yes_basic">Yes, but basic/DIY</option>
          <option value="in_progress">Currently being designed</option>
          <option value="need_one">Need one designed</option>
        </Select>
      </FormField>

      <FormField label="Do you have brand colors?">
        <Select
          value={watch("brandingDesign.hasBrandColors") || ""}
          onChange={(e) =>
            setValue("brandingDesign.hasBrandColors", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes_defined">Yes, clearly defined</option>
          <option value="yes_loose">Yes, but loosely defined</option>
          <option value="no">No, open to suggestions</option>
        </Select>
      </FormField>

      {(watch("brandingDesign.hasBrandColors") === "yes_defined" ||
        watch("brandingDesign.hasBrandColors") === "yes_loose") && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Primary Color">
            <Input
              placeholder="#000000 or 'Black'"
              {...register("brandingDesign.primaryColor")}
            />
          </FormField>
          <FormField label="Secondary Color">
            <Input
              placeholder="#FFFFFF or 'White'"
              {...register("brandingDesign.secondaryColor")}
            />
          </FormField>
        </div>
      )}

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Design Preferences
        </h3>

        <FormField label="What design styles appeal to you?">
          <CheckboxGroup
            options={[
              { value: "minimalist", label: "Minimalist / Clean" },
              { value: "modern", label: "Modern / Contemporary" },
              { value: "bold", label: "Bold / Statement-making" },
              { value: "luxury", label: "Luxury / Elegant" },
              { value: "streetwear", label: "Streetwear / Urban" },
              { value: "vintage", label: "Vintage / Retro" },
            ]}
            value={watch("brandingDesign.preferredStyles") || []}
            onChange={(values) =>
              setValue("brandingDesign.preferredStyles", values)
            }
            columns={2}
          />
        </FormField>

        <div className="mt-4 space-y-4">
          <p className="text-sm text-[var(--foreground-muted)]">
            Share a website you like for inspiration (doesn't have to be clothing)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Website URL">
              <Input
                placeholder="https://..."
                {...register("brandingDesign.inspirationSite1Url")}
              />
            </FormField>
            <FormField label="What do you like about it?">
              <Input
                placeholder="Clean layout, photography, colors..."
                {...register("brandingDesign.inspirationSite1Likes")}
              />
            </FormField>
          </div>
        </div>
      </div>
    </div>
  );
}
