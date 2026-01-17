"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasAboutSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What stage is your company at?">
        <Select {...register("saasAbout.companyStage")}>
          <option value="">Select...</option>
          <option value="pre-launch">Pre-launch / Building</option>
          <option value="early">Early stage (0-50 customers)</option>
          <option value="growing">Growing (50-500 customers)</option>
          <option value="scaling">Scaling (500+ customers)</option>
          <option value="enterprise">Enterprise / Established</option>
        </Select>
      </FormField>

      <FormField label="Product name">
        <Input
          {...register("saasAbout.productName")}
          placeholder="Your product or company name"
        />
      </FormField>

      <FormField label="Product tagline (one-liner)">
        <Input
          {...register("saasAbout.productTagline")}
          placeholder="e.g., 'The all-in-one platform for...'"
        />
      </FormField>

      <FormField label="Product description">
        <Textarea
          {...register("saasAbout.productDescription")}
          placeholder="What does your product do? What problem does it solve?"
        />
      </FormField>

      <FormField label="Target market">
        <Select {...register("saasAbout.targetMarket")}>
          <option value="">Select...</option>
          <option value="smb">Small/Medium Business (SMB)</option>
          <option value="mid-market">Mid-Market</option>
          <option value="enterprise">Enterprise</option>
          <option value="consumer">Consumer / B2C</option>
          <option value="mixed">Multiple segments</option>
        </Select>
      </FormField>

      <FormField label="Industry verticals you serve">
        <CheckboxGroup
          options={[
            { value: "tech", label: "Technology" },
            { value: "healthcare", label: "Healthcare" },
            { value: "finance", label: "Finance / Fintech" },
            { value: "ecommerce", label: "E-commerce / Retail" },
            { value: "education", label: "Education" },
            { value: "marketing", label: "Marketing / Advertising" },
            { value: "hr", label: "HR / People" },
            { value: "sales", label: "Sales" },
            { value: "general", label: "Industry agnostic" },
          ]}
          value={watch("saasAbout.industryVertical") || []}
          onChange={(values) => setValue("saasAbout.industryVertical", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Current website (if any)">
        <Input
          {...register("saasAbout.currentWebsite")}
          placeholder="https://..."
        />
      </FormField>

      <FormField label="What do you like about your current site?">
        <Textarea
          {...register("saasAbout.currentWebsiteLikes")}
          placeholder="What's working well?"
        />
      </FormField>

      <FormField label="What problems are you having?">
        <Textarea
          {...register("saasAbout.currentWebsiteProblems")}
          placeholder="What's not working or needs improvement?"
        />
      </FormField>
    </div>
  );
}
