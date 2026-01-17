"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function BlogMonetizationSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="How do you plan to monetize your blog?">
        <CheckboxGroup
          options={[
            { value: "no_plans", label: "No monetization planned" },
            { value: "display_ads", label: "Display ads (AdSense, Mediavine)" },
            { value: "affiliate", label: "Affiliate marketing" },
            { value: "sponsored", label: "Sponsored posts" },
            { value: "products", label: "Digital products (ebooks, courses)" },
            { value: "services", label: "Services (consulting, freelance)" },
            { value: "membership", label: "Paid membership/subscription" },
            { value: "donations", label: "Donations/Tips" },
          ]}
          value={watch("blogMonetization.monetizationPlans") || []}
          onChange={(values) => setValue("blogMonetization.monetizationPlans", values)}
          columns={2}
        />
      </FormField>

      {watch("blogMonetization.monetizationPlans")?.includes("display_ads") && (
        <FormField label="Where should ads appear?">
          <Select {...register("blogMonetization.adsPlacement")}>
            <option value="">Select...</option>
            <option value="minimal">Minimal - sidebar only</option>
            <option value="moderate">Moderate - sidebar + in-content</option>
            <option value="maximum">Maximum - wherever profitable</option>
          </Select>
        </FormField>
      )}

      {watch("blogMonetization.monetizationPlans")?.includes("affiliate") && (
        <FormField label="Need affiliate disclosure setup?">
          <Select {...register("blogMonetization.affiliateDisclosure")}>
            <option value="">Select...</option>
            <option value="yes">Yes, need proper disclosures</option>
            <option value="have">Already have my disclosure</option>
          </Select>
        </FormField>
      )}

      <FormField label="Interested in paid/premium content?">
        <Select {...register("blogMonetization.paidContent")}>
          <option value="">Select...</option>
          <option value="yes">Yes, paywall some content</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No, all content free</option>
        </Select>
      </FormField>

      {watch("blogMonetization.paidContent") === "yes" && (
        <FormField label="Membership platform preference">
          <Input
            {...register("blogMonetization.membershipPlatform")}
            placeholder="e.g., Patreon, Memberful, Ghost, Buy Me a Coffee"
          />
        </FormField>
      )}

      <FormField label="Will you sell digital products?">
        <Select {...register("blogMonetization.productSales")}>
          <option value="">Select...</option>
          <option value="yes">Yes, ebooks/courses/downloads</option>
          <option value="maybe">Maybe later</option>
          <option value="no">No product sales planned</option>
        </Select>
      </FormField>
    </div>
  );
}
