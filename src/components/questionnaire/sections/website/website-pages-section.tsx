"use client";

import { UseFormReturn } from "react-hook-form";
import { WebsiteData } from "@/lib/website/website-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface WebsitePagesSectionProps {
  form: UseFormReturn<WebsiteData>;
}

export function WebsitePagesSection({ form }: WebsitePagesSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Which pages do you need?">
        <CheckboxGroup
          options={[
            { value: "home", label: "Home" },
            { value: "about", label: "About Us" },
            { value: "services", label: "Services" },
            { value: "contact", label: "Contact" },
            { value: "team", label: "Team/Staff" },
            { value: "gallery", label: "Gallery/Portfolio" },
            { value: "testimonials", label: "Testimonials" },
            { value: "faq", label: "FAQ" },
            { value: "blog", label: "Blog/News" },
            { value: "pricing", label: "Pricing" },
            { value: "location", label: "Location/Directions" },
            { value: "careers", label: "Careers" },
            { value: "privacy", label: "Privacy Policy" },
            { value: "terms", label: "Terms of Service" },
          ]}
          value={watch("websitePages.essentialPages") || []}
          onChange={(values) => setValue("websitePages.essentialPages", values)}
        />
      </FormField>

      <FormField label="Any other pages you need?">
        <Textarea
          {...register("websitePages.additionalPages")}
          placeholder="List any additional pages not mentioned above"
          rows={2}
        />
      </FormField>

      <FormField label="Do you have content ready for the website?">
        <Select {...register("websitePages.contentReadiness")}>
          <option value="">Select...</option>
          <option value="ready">Yes, all content is ready</option>
          <option value="partial">Some content is ready</option>
          <option value="not-ready">No, I need to create content</option>
          <option value="need-help">I need help with content</option>
        </Select>
      </FormField>

      <FormField label="Do you need copywriting help?">
        <Select {...register("websitePages.needCopywriting")}>
          <option value="">Select...</option>
          <option value="no">No, I will provide all text</option>
          <option value="some">Some help with editing/polishing</option>
          <option value="yes">Yes, I need professional copywriting</option>
        </Select>
      </FormField>
    </div>
  );
}
