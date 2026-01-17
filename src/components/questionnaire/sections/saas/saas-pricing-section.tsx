"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasPricingSection({ form }: SectionProps) {
  const { register, watch } = form;

  return (
    <div className="space-y-6">
      <FormField label="Pricing model">
        <Select {...register("saasPricing.pricingModel")}>
          <option value="">Select...</option>
          <option value="subscription">Subscription (monthly/annual)</option>
          <option value="usage">Usage-based / Pay as you go</option>
          <option value="freemium">Freemium</option>
          <option value="one-time">One-time purchase</option>
          <option value="hybrid">Hybrid (base + usage)</option>
          <option value="custom">Custom / Quote-based</option>
        </Select>
      </FormField>

      <FormField label="How many pricing tiers?">
        <Select {...register("saasPricing.pricingTiers")}>
          <option value="">Select...</option>
          <option value="1">Single plan</option>
          <option value="2">2 tiers</option>
          <option value="3">3 tiers (most common)</option>
          <option value="4">4+ tiers</option>
          <option value="custom">Fully custom pricing</option>
        </Select>
      </FormField>

      <FormField label="Show pricing on website?">
        <Select {...register("saasPricing.showPricing")}>
          <option value="">Select...</option>
          <option value="yes">Yes, display all pricing</option>
          <option value="partial">Some tiers, Contact us for enterprise</option>
          <option value="no">No, Contact for pricing only</option>
        </Select>
      </FormField>

      <FormField label="Offer a free trial?">
        <Select {...register("saasPricing.hasFreeTrial")}>
          <option value="">Select...</option>
          <option value="yes">Yes</option>
          <option value="planned">Planning to</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      {watch("saasPricing.hasFreeTrial") === "yes" && (
        <FormField label="Trial length">
          <Input
            {...register("saasPricing.trialLength")}
            placeholder="e.g., 7 days, 14 days, 30 days"
          />
        </FormField>
      )}

      <FormField label="Offer a free plan?">
        <Select {...register("saasPricing.hasFreePlan")}>
          <option value="">Select...</option>
          <option value="yes">Yes, freemium model</option>
          <option value="no">No free plan</option>
        </Select>
      </FormField>

      <FormField label="Enterprise/custom plan?">
        <Select {...register("saasPricing.enterprisePlan")}>
          <option value="">Select...</option>
          <option value="yes">Yes, Contact sales tier</option>
          <option value="maybe">Maybe in the future</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="Annual billing discount?">
        <Select {...register("saasPricing.annualDiscount")}>
          <option value="">Select...</option>
          <option value="yes">Yes, offer annual savings</option>
          <option value="no">No discount</option>
          <option value="annual-only">Annual billing only</option>
        </Select>
      </FormField>
    </div>
  );
}
