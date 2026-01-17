"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface BrandUsageSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BrandUsageSection({ form }: BrandUsageSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Where will your brand primarily be used?">
        <CheckboxGroup
          options={[
            { value: "digital", label: "Digital/Online" },
            { value: "print", label: "Print materials" },
            { value: "retail", label: "Retail/Physical store" },
            { value: "office", label: "Office/Corporate space" },
            { value: "events", label: "Events/Trade shows" },
            { value: "products", label: "Product packaging" },
            { value: "vehicles", label: "Vehicles/Fleet" },
            { value: "uniforms", label: "Uniforms/Apparel" },
          ]}
          value={watch("brandUsage.primaryUsage") || []}
          onChange={(values) => setValue("brandUsage.primaryUsage", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Any industry-specific applications?">
        <Textarea
          {...register("brandUsage.industrySpecific")}
          placeholder="e.g., restaurant menus, real estate signs, medical forms..."
          rows={2}
        />
      </FormField>

      <FormField label="Physical/print applications">
        <CheckboxGroup
          options={[
            { value: "business-cards", label: "Business cards" },
            { value: "letterhead", label: "Letterhead/stationery" },
            { value: "brochures", label: "Brochures/flyers" },
            { value: "signage", label: "Signage" },
            { value: "banners", label: "Banners/displays" },
            { value: "packaging", label: "Product packaging" },
            { value: "merchandise", label: "Merchandise/swag" },
            { value: "uniforms", label: "Uniforms/workwear" },
            { value: "vehicles", label: "Vehicle graphics" },
            { value: "promotional", label: "Promotional items" },
          ]}
          value={watch("brandUsage.physicalApplications") || []}
          onChange={(values) => setValue("brandUsage.physicalApplications", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Digital applications">
        <CheckboxGroup
          options={[
            { value: "website", label: "Website" },
            { value: "mobile-app", label: "Mobile app" },
            { value: "email", label: "Email marketing" },
            { value: "presentations", label: "Presentations" },
            { value: "documents", label: "Documents/PDFs" },
            { value: "video", label: "Video content" },
            { value: "ads", label: "Digital advertising" },
            { value: "software", label: "Software/UI" },
          ]}
          value={watch("brandUsage.digitalApplications") || []}
          onChange={(values) => setValue("brandUsage.digitalApplications", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Which social media platforms do you use?">
        <CheckboxGroup
          options={[
            { value: "instagram", label: "Instagram" },
            { value: "facebook", label: "Facebook" },
            { value: "linkedin", label: "LinkedIn" },
            { value: "twitter", label: "X (Twitter)" },
            { value: "tiktok", label: "TikTok" },
            { value: "youtube", label: "YouTube" },
            { value: "pinterest", label: "Pinterest" },
            { value: "threads", label: "Threads" },
            { value: "snapchat", label: "Snapchat" },
            { value: "other", label: "Other" },
          ]}
          value={watch("brandUsage.socialPlatforms") || []}
          onChange={(values) => setValue("brandUsage.socialPlatforms", values)}
          columns={3}
        />
      </FormField>

      <FormField label="Do you use any advertising channels?">
        <CheckboxGroup
          options={[
            { value: "google", label: "Google Ads" },
            { value: "meta", label: "Meta (Facebook/Instagram)" },
            { value: "linkedin-ads", label: "LinkedIn Ads" },
            { value: "tiktok-ads", label: "TikTok Ads" },
            { value: "youtube-ads", label: "YouTube Ads" },
            { value: "display", label: "Display advertising" },
            { value: "print-ads", label: "Print advertising" },
            { value: "outdoor", label: "Outdoor/Billboard" },
            { value: "radio-tv", label: "Radio/TV" },
            { value: "none", label: "No advertising currently" },
          ]}
          value={watch("brandUsage.advertisingChannels") || []}
          onChange={(values) => setValue("brandUsage.advertisingChannels", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Do you anticipate scaling your brand?">
        <Textarea
          {...register("brandUsage.scalingNeeds")}
          placeholder="e.g., new locations, franchising, product lines, international expansion..."
          rows={3}
        />
      </FormField>

      <FormField label="Any special considerations for your brand usage?">
        <Textarea
          {...register("brandUsage.specialConsiderations")}
          placeholder="e.g., accessibility requirements, regulatory compliance, co-branding needs..."
          rows={3}
        />
      </FormField>
    </div>
  );
}
