"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface BusinessOverviewSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BusinessOverviewSection({ form }: BusinessOverviewSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Tell us about your business">
        <Textarea
          {...register("businessOverview.businessDescription")}
          placeholder="What does your business do? What products or services do you offer?"
          rows={4}
        />
      </FormField>

      <FormField label="What industry are you in?">
        <Select {...register("businessOverview.industry")}>
          <option value="">Select your industry...</option>
          <option value="technology">Technology & Software</option>
          <option value="healthcare">Healthcare & Medical</option>
          <option value="finance">Finance & Banking</option>
          <option value="retail">Retail & E-commerce</option>
          <option value="food">Food & Beverage</option>
          <option value="hospitality">Hospitality & Travel</option>
          <option value="real-estate">Real Estate</option>
          <option value="education">Education & Training</option>
          <option value="professional-services">Professional Services</option>
          <option value="creative">Creative & Design</option>
          <option value="manufacturing">Manufacturing</option>
          <option value="construction">Construction</option>
          <option value="nonprofit">Non-profit & NGO</option>
          <option value="entertainment">Entertainment & Media</option>
          <option value="fitness">Fitness & Wellness</option>
          <option value="beauty">Beauty & Personal Care</option>
          <option value="automotive">Automotive</option>
          <option value="agriculture">Agriculture</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Year established">
          <Input
            {...register("businessOverview.yearEstablished")}
            placeholder="e.g., 2020"
          />
        </FormField>

        <FormField label="Business stage">
          <Select {...register("businessOverview.businessStage")}>
            <option value="">Select...</option>
            <option value="startup">Startup / Just starting</option>
            <option value="early">Early stage (1-2 years)</option>
            <option value="growing">Growing (3-5 years)</option>
            <option value="established">Established (5+ years)</option>
            <option value="rebrand">Established - Rebranding</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Number of employees">
        <Select {...register("businessOverview.employeeCount")}>
          <option value="">Select...</option>
          <option value="solo">Just me</option>
          <option value="2-10">2-10 employees</option>
          <option value="11-50">11-50 employees</option>
          <option value="51-200">51-200 employees</option>
          <option value="201-500">201-500 employees</option>
          <option value="500+">500+ employees</option>
        </Select>
      </FormField>

      <FormField label="Who is your target market?">
        <Textarea
          {...register("businessOverview.targetMarket")}
          placeholder="Describe your ideal customers or clients"
          rows={3}
        />
      </FormField>

      <FormField label="Geographic reach">
        <CheckboxGroup
          options={[
            { value: "local", label: "Local (city/region)" },
            { value: "regional", label: "Regional (state/province)" },
            { value: "national", label: "National" },
            { value: "international", label: "International" },
            { value: "global", label: "Global" },
          ]}
          value={watch("businessOverview.geographicReach") || []}
          onChange={(values) => setValue("businessOverview.geographicReach", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What challenges are you currently facing with your brand?">
        <Textarea
          {...register("businessOverview.currentChallenges")}
          placeholder="e.g., Inconsistent visual identity, outdated look, difficulty standing out from competitors..."
          rows={3}
        />
      </FormField>
    </div>
  );
}
