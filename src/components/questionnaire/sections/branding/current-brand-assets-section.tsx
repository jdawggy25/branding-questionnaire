"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface CurrentBrandAssetsSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function CurrentBrandAssetsSection({ form }: CurrentBrandAssetsSectionProps) {
  const { register, watch, setValue } = form;
  const hasExistingBrand = watch("currentBrandAssets.hasExistingBrand");
  const hasLogo = watch("currentBrandAssets.hasLogo");

  return (
    <div className="space-y-6">
      <FormField label="Do you have an existing brand identity?">
        <Select {...register("currentBrandAssets.hasExistingBrand")}>
          <option value="">Select...</option>
          <option value="yes-keep">Yes, and I want to evolve/refine it</option>
          <option value="yes-replace">Yes, but I want to start fresh</option>
          <option value="no">No, this is a new brand</option>
          <option value="partial">Partially - I have some elements</option>
        </Select>
      </FormField>

      {(hasExistingBrand === "yes-keep" || hasExistingBrand === "partial") && (
        <>
          <FormField label="What existing brand assets do you have?">
            <CheckboxGroup
              options={[
                { value: "logo", label: "Logo" },
                { value: "colors", label: "Brand colors" },
                { value: "fonts", label: "Brand fonts" },
                { value: "business-cards", label: "Business cards" },
                { value: "letterhead", label: "Letterhead" },
                { value: "website", label: "Website design" },
                { value: "social-profiles", label: "Social media profiles" },
                { value: "marketing-materials", label: "Marketing materials" },
                { value: "signage", label: "Signage" },
                { value: "packaging", label: "Packaging" },
                { value: "brand-guidelines", label: "Brand guidelines" },
              ]}
              value={watch("currentBrandAssets.existingAssets") || []}
              onChange={(values) => setValue("currentBrandAssets.existingAssets", values)}
              columns={2}
            />
          </FormField>

          <FormField label="What elements do you want to KEEP from your current brand?">
            <CheckboxGroup
              options={[
                { value: "logo", label: "Logo" },
                { value: "colors", label: "Color scheme" },
                { value: "fonts", label: "Typography" },
                { value: "name", label: "Brand name" },
                { value: "tagline", label: "Tagline" },
                { value: "icon", label: "Icon/Symbol" },
                { value: "style", label: "Overall style" },
              ]}
              value={watch("currentBrandAssets.keepElements") || []}
              onChange={(values) => setValue("currentBrandAssets.keepElements", values)}
              columns={2}
            />
          </FormField>

          <FormField label="What elements do you want to CHANGE?">
            <CheckboxGroup
              options={[
                { value: "logo", label: "Logo" },
                { value: "colors", label: "Color scheme" },
                { value: "fonts", label: "Typography" },
                { value: "tagline", label: "Tagline" },
                { value: "icon", label: "Icon/Symbol" },
                { value: "style", label: "Overall style" },
                { value: "everything", label: "Everything - complete refresh" },
              ]}
              value={watch("currentBrandAssets.changeElements") || []}
              onChange={(values) => setValue("currentBrandAssets.changeElements", values)}
              columns={2}
            />
          </FormField>
        </>
      )}

      {hasExistingBrand !== "no" && hasExistingBrand && (
        <FormField label="How would you describe your desired brand evolution?">
          <Select {...register("currentBrandAssets.brandEvolution")}>
            <option value="">Select...</option>
            <option value="refresh">Light refresh - modernize while keeping recognition</option>
            <option value="evolve">Evolution - significant updates but maintain essence</option>
            <option value="rebrand">Rebrand - major changes, new direction</option>
            <option value="complete">Complete transformation - start from scratch</option>
          </Select>
        </FormField>
      )}

      <FormField label="Do you currently have a logo?">
        <Select {...register("currentBrandAssets.hasLogo")}>
          <option value="">Select...</option>
          <option value="yes-love">Yes, and I love it</option>
          <option value="yes-okay">Yes, but it needs improvement</option>
          <option value="yes-hate">Yes, but I want a new one</option>
          <option value="no">No, I need one created</option>
        </Select>
      </FormField>

      {hasLogo && hasLogo !== "no" && (
        <>
          <FormField label="What do you like about your current logo?">
            <Textarea
              {...register("currentBrandAssets.currentLogoLikes")}
              placeholder="What works well? What should we keep or build upon?"
              rows={3}
            />
          </FormField>

          <FormField label="What do you dislike about your current logo?">
            <Textarea
              {...register("currentBrandAssets.currentLogoDislikes")}
              placeholder="What doesn't work? What would you change?"
              rows={3}
            />
          </FormField>
        </>
      )}

      <FormField label="Any other feedback about your current brand?">
        <Textarea
          {...register("currentBrandAssets.logoFeedback")}
          placeholder="Share any thoughts, concerns, or ideas about your current or desired branding"
          rows={3}
        />
      </FormField>
    </div>
  );
}
