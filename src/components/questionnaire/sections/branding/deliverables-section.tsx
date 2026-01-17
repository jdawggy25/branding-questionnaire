"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface DeliverablesSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function DeliverablesSection({ form }: DeliverablesSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What do you need?">
        <CheckboxGroup
          options={[
            { value: "logo", label: "Logo" },
            { value: "business-cards", label: "Business Cards" },
            { value: "letterhead", label: "Letterhead" },
            { value: "social-media", label: "Social Media Kit" },
            { value: "brand-guidelines", label: "Brand Guidelines" },
            { value: "website", label: "Website Assets" },
            { value: "packaging", label: "Packaging" },
            { value: "signage", label: "Signage" },
          ]}
          value={watch("deliverables.whatYouNeed") || []}
          onChange={(values) => setValue("deliverables.whatYouNeed", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Timeline">
        <Select
          value={watch("deliverables.timeline") || ""}
          onChange={(e) => setValue("deliverables.timeline", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="asap">ASAP</option>
          <option value="2-4-weeks">2-4 weeks</option>
          <option value="1-2-months">1-2 months</option>
          <option value="flexible">Flexible</option>
        </Select>
      </FormField>

      <FormField label="Budget">
        <Select
          value={watch("deliverables.budget") || ""}
          onChange={(e) => setValue("deliverables.budget", e.target.value)}
        >
          <option value="">Select...</option>
          <option value="under-1000">Under $1,000</option>
          <option value="1000-2500">$1,000 - $2,500</option>
          <option value="2500-5000">$2,500 - $5,000</option>
          <option value="5000-plus">$5,000+</option>
          <option value="discuss">Let's discuss</option>
        </Select>
      </FormField>

      <FormField label="Anything else?">
        <Textarea
          {...register("deliverables.notes")}
          placeholder="Any other details, questions, or special requests..."
          rows={3}
        />
      </FormField>
    </div>
  );
}
