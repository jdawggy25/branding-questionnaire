"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface BrandDeliverablesSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BrandDeliverablesSection({ form }: BrandDeliverablesSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What are your primary branding needs?">
        <CheckboxGroup
          options={[
            { value: "logo", label: "Logo design" },
            { value: "brand-identity", label: "Complete brand identity" },
            { value: "brand-guidelines", label: "Brand guidelines document" },
            { value: "brand-strategy", label: "Brand strategy" },
            { value: "naming", label: "Brand naming" },
            { value: "tagline", label: "Tagline/slogan development" },
            { value: "rebrand", label: "Rebrand/refresh" },
          ]}
          value={watch("brandDeliverables.primaryDeliverables") || []}
          onChange={(values) => setValue("brandDeliverables.primaryDeliverables", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What logo variations do you need?">
        <CheckboxGroup
          options={[
            { value: "primary", label: "Primary logo" },
            { value: "secondary", label: "Secondary/alternate logo" },
            { value: "icon", label: "Icon/mark only" },
            { value: "wordmark", label: "Wordmark only" },
            { value: "horizontal", label: "Horizontal layout" },
            { value: "vertical", label: "Vertical/stacked layout" },
            { value: "monochrome", label: "Monochrome version" },
            { value: "reversed", label: "Reversed (for dark backgrounds)" },
            { value: "favicon", label: "Favicon" },
          ]}
          value={watch("brandDeliverables.logoVariations") || []}
          onChange={(values) => setValue("brandDeliverables.logoVariations", values)}
          columns={3}
        />
      </FormField>

      <FormField label="What print materials do you need?">
        <CheckboxGroup
          options={[
            { value: "business-cards", label: "Business cards" },
            { value: "letterhead", label: "Letterhead" },
            { value: "envelope", label: "Envelopes" },
            { value: "brochure", label: "Brochures" },
            { value: "flyer", label: "Flyers" },
            { value: "poster", label: "Posters" },
            { value: "presentation", label: "Presentation templates" },
            { value: "proposal", label: "Proposal templates" },
            { value: "invoice", label: "Invoice templates" },
            { value: "none", label: "No print materials needed" },
          ]}
          value={watch("brandDeliverables.printMaterials") || []}
          onChange={(values) => setValue("brandDeliverables.printMaterials", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What digital assets do you need?">
        <CheckboxGroup
          options={[
            { value: "social-profiles", label: "Social media profile images" },
            { value: "social-templates", label: "Social media post templates" },
            { value: "email-signature", label: "Email signature" },
            { value: "email-templates", label: "Email templates" },
            { value: "web-graphics", label: "Website graphics" },
            { value: "ads", label: "Digital ad templates" },
            { value: "zoom-background", label: "Video call backgrounds" },
            { value: "none", label: "No digital assets needed" },
          ]}
          value={watch("brandDeliverables.digitalAssets") || []}
          onChange={(values) => setValue("brandDeliverables.digitalAssets", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What marketing materials do you need?">
        <CheckboxGroup
          options={[
            { value: "brand-deck", label: "Brand presentation deck" },
            { value: "sales-deck", label: "Sales deck/pitch deck" },
            { value: "media-kit", label: "Media/press kit" },
            { value: "one-pager", label: "One-pager/sell sheet" },
            { value: "case-study", label: "Case study templates" },
            { value: "white-paper", label: "White paper templates" },
            { value: "none", label: "No marketing materials needed" },
          ]}
          value={watch("brandDeliverables.marketingMaterials") || []}
          onChange={(values) => setValue("brandDeliverables.marketingMaterials", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Do you need signage or packaging design?">
        <CheckboxGroup
          options={[
            { value: "storefront", label: "Storefront signage" },
            { value: "interior", label: "Interior signage" },
            { value: "vehicle", label: "Vehicle wrap/graphics" },
            { value: "trade-show", label: "Trade show booth" },
            { value: "packaging", label: "Product packaging" },
            { value: "labels", label: "Product labels" },
            { value: "tags", label: "Hang tags" },
            { value: "none", label: "None of these" },
          ]}
          value={watch("brandDeliverables.signagePackaging") || []}
          onChange={(values) => setValue("brandDeliverables.signagePackaging", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What social media assets do you need?">
        <CheckboxGroup
          options={[
            { value: "profile-pics", label: "Profile pictures" },
            { value: "cover-photos", label: "Cover photos/banners" },
            { value: "highlight-covers", label: "Story highlight covers" },
            { value: "post-templates", label: "Post templates" },
            { value: "story-templates", label: "Story templates" },
            { value: "carousel-templates", label: "Carousel templates" },
            { value: "animated", label: "Animated graphics" },
            { value: "none", label: "No social assets needed" },
          ]}
          value={watch("brandDeliverables.socialMediaAssets") || []}
          onChange={(values) => setValue("brandDeliverables.socialMediaAssets", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Do you need brand guidelines?">
        <Select {...register("brandDeliverables.brandGuidelines")}>
          <option value="">Select...</option>
          <option value="yes-comprehensive">Yes, comprehensive guidelines</option>
          <option value="yes-basic">Yes, basic guidelines</option>
          <option value="yes-one-page">Yes, one-page quick reference</option>
          <option value="no">No, not at this time</option>
        </Select>
      </FormField>

      {watch("brandDeliverables.brandGuidelines")?.startsWith("yes") && (
        <FormField label="How detailed should your brand guidelines be?">
          <Select {...register("brandDeliverables.guidelinesDepth")}>
            <option value="">Select...</option>
            <option value="essential">Essential - Logo, colors, fonts basics</option>
            <option value="standard">Standard - Plus usage rules, examples</option>
            <option value="comprehensive">Comprehensive - Full brand bible</option>
            <option value="enterprise">Enterprise - Multi-brand, detailed specs</option>
          </Select>
        </FormField>
      )}

      <FormField label="Any other deliverables you need?">
        <Textarea
          {...register("brandDeliverables.additionalDeliverables")}
          placeholder="Describe any other brand assets or materials you need"
          rows={3}
        />
      </FormField>
    </div>
  );
}
