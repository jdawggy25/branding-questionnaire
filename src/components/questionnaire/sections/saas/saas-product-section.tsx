"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasProductSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What type of product is it?">
        <CheckboxGroup
          options={[
            { value: "web-app", label: "Web application" },
            { value: "mobile-app", label: "Mobile app" },
            { value: "desktop-app", label: "Desktop application" },
            { value: "api", label: "API / Developer tool" },
            { value: "platform", label: "Platform / Marketplace" },
            { value: "browser-extension", label: "Browser extension" },
          ]}
          value={watch("saasProduct.productType") || []}
          onChange={(values) => setValue("saasProduct.productType", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Core features (describe your main features)">
        <Textarea
          {...register("saasProduct.coreFeatures")}
          placeholder="List your product's main features and capabilities"
        />
      </FormField>

      <FormField label="Key benefits for customers">
        <CheckboxGroup
          options={[
            { value: "time-saving", label: "Saves time" },
            { value: "cost-reduction", label: "Reduces costs" },
            { value: "revenue-increase", label: "Increases revenue" },
            { value: "productivity", label: "Improves productivity" },
            { value: "collaboration", label: "Better collaboration" },
            { value: "insights", label: "Better insights/analytics" },
            { value: "automation", label: "Automates workflows" },
            { value: "security", label: "Improves security" },
          ]}
          value={watch("saasProduct.keyBenefits") || []}
          onChange={(values) => setValue("saasProduct.keyBenefits", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Main competitors">
        <Textarea
          {...register("saasProduct.competitorProducts")}
          placeholder="Who do you compete with? List competitor products/companies"
        />
      </FormField>

      <FormField label="What makes you different?">
        <Textarea
          {...register("saasProduct.differentiators")}
          placeholder="Your unique value proposition - why choose you over competitors?"
        />
      </FormField>

      <FormField label="Do you have a product demo?">
        <Select {...register("saasProduct.hasDemo")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="planned">Planning to create one</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      {watch("saasProduct.hasDemo") === "yes" && (
        <FormField label="Demo type">
          <Select {...register("saasProduct.demoType")}>
            <option value="">Select...</option>
            <option value="interactive">Interactive demo</option>
            <option value="video">Video demo/walkthrough</option>
            <option value="trial">Free trial</option>
            <option value="sandbox">Sandbox environment</option>
            <option value="live">Live demo with sales</option>
          </Select>
        </FormField>
      )}

      <FormField label="Do you have a free version?">
        <Select {...register("saasProduct.hasFreeVersion")}>
          <option value="">Select...</option>
          <option value="yes">Yes, freemium model</option>
          <option value="trial-only">Free trial only</option>
          <option value="no">No, paid only</option>
        </Select>
      </FormField>
    </div>
  );
}
