"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasHomepageSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Hero section style">
        <Select {...register("saasHomepage.heroStyle")}>
          <option value="">Select...</option>
          <option value="product-demo">Product demo/screenshot</option>
          <option value="video">Video background/demo</option>
          <option value="animation">Animated illustration</option>
          <option value="minimal">Minimal/text-focused</option>
          <option value="interactive">Interactive demo</option>
        </Select>
      </FormField>

      <FormField label="Above-the-fold elements">
        <CheckboxGroup
          options={[
            { value: "headline", label: "Strong headline + subhead" },
            { value: "cta", label: "Primary CTA button" },
            { value: "demo", label: "Demo/screenshot" },
            { value: "video", label: "Video" },
            { value: "stats", label: "Key metrics/stats" },
            { value: "logos", label: "Customer logos" },
            { value: "trial", label: "Free trial form" },
          ]}
          value={watch("saasHomepage.aboveFoldElements") || []}
          onChange={(values) => setValue("saasHomepage.aboveFoldElements", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Social proof to display">
        <CheckboxGroup
          options={[
            { value: "customer-logos", label: "Customer logos" },
            { value: "testimonials", label: "Testimonials" },
            { value: "reviews", label: "Review badges (G2, Capterra)" },
            { value: "stats", label: "Usage statistics" },
            { value: "case-studies", label: "Case study snippets" },
            { value: "awards", label: "Awards/recognition" },
          ]}
          value={watch("saasHomepage.socialProof") || []}
          onChange={(values) => setValue("saasHomepage.socialProof", values)}
          columns={2}
        />
      </FormField>

      <FormField label="How to display features?">
        <Select {...register("saasHomepage.featureDisplay")}>
          <option value="">Select...</option>
          <option value="grid">Feature grid</option>
          <option value="tabs">Tabbed sections</option>
          <option value="scroll">Scroll-triggered animations</option>
          <option value="bento">Bento box layout</option>
          <option value="alternating">Alternating image/text</option>
        </Select>
      </FormField>

      <FormField label="Show pricing on homepage?">
        <Select {...register("saasHomepage.showPricingOnHome")}>
          <option value="">Select...</option>
          <option value="yes">Yes, pricing table</option>
          <option value="preview">Preview/teaser with link</option>
          <option value="no">No, separate page only</option>
        </Select>
      </FormField>

      <FormField label="Primary call-to-action">
        <Input
          {...register("saasHomepage.primaryCta")}
          placeholder="e.g., Start free trial, Get a demo, Sign up free"
        />
      </FormField>

      <FormField label="Secondary call-to-action">
        <Input
          {...register("saasHomepage.secondaryCta")}
          placeholder="e.g., Watch video, Learn more, See pricing"
        />
      </FormField>
    </div>
  );
}
