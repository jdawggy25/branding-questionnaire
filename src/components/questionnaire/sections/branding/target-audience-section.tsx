"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface TargetAudienceSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function TargetAudienceSection({ form }: TargetAudienceSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Describe your primary target audience">
        <Textarea
          {...register("targetAudience.primaryAudience")}
          placeholder="Who is your ideal customer? What do they do? What are their characteristics?"
          rows={4}
        />
      </FormField>

      <FormField label="What age groups does your audience fall into?">
        <CheckboxGroup
          options={[
            { value: "under-18", label: "Under 18" },
            { value: "18-24", label: "18-24" },
            { value: "25-34", label: "25-34" },
            { value: "35-44", label: "35-44" },
            { value: "45-54", label: "45-54" },
            { value: "55-64", label: "55-64" },
            { value: "65+", label: "65+" },
            { value: "all", label: "All ages" },
          ]}
          value={watch("targetAudience.audienceAge") || []}
          onChange={(values) => setValue("targetAudience.audienceAge", values)}
          columns={2}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Primary gender">
          <Select {...register("targetAudience.audienceGender")}>
            <option value="">Select...</option>
            <option value="male">Primarily male</option>
            <option value="female">Primarily female</option>
            <option value="all">All genders equally</option>
          </Select>
        </FormField>

        <FormField label="Income level">
          <Select {...register("targetAudience.audienceIncome")}>
            <option value="">Select...</option>
            <option value="budget">Budget-conscious</option>
            <option value="middle">Middle income</option>
            <option value="upper-middle">Upper-middle income</option>
            <option value="affluent">Affluent / High income</option>
            <option value="luxury">Luxury / Ultra high net worth</option>
            <option value="varied">Varied income levels</option>
          </Select>
        </FormField>
      </div>

      <FormField label="Education level">
        <Select {...register("targetAudience.audienceEducation")}>
          <option value="">Select...</option>
          <option value="high-school">High school</option>
          <option value="some-college">Some college</option>
          <option value="bachelors">Bachelor's degree</option>
          <option value="masters">Master's degree or higher</option>
          <option value="varied">Varied education levels</option>
        </Select>
      </FormField>

      <FormField label="What are your audience's interests and hobbies?">
        <Textarea
          {...register("targetAudience.audienceInterests")}
          placeholder="e.g., technology, fitness, travel, sustainability, fashion..."
          rows={3}
        />
      </FormField>

      <FormField label="What problems or pain points does your audience have?">
        <Textarea
          {...register("targetAudience.audiencePainPoints")}
          placeholder="What challenges do they face that your product/service solves?"
          rows={3}
        />
      </FormField>

      <FormField label="What does your audience value most?">
        <Textarea
          {...register("targetAudience.audienceValues")}
          placeholder="e.g., quality, affordability, convenience, sustainability, innovation..."
          rows={3}
        />
      </FormField>

      <FormField label="How does your audience typically make purchasing decisions?">
        <Textarea
          {...register("targetAudience.buyingBehavior")}
          placeholder="e.g., research extensively, impulse buyers, seek recommendations, price-sensitive..."
          rows={3}
        />
      </FormField>

      <FormField label="If you could describe your ideal customer as a person, who would they be?">
        <Textarea
          {...register("targetAudience.audiencePersona")}
          placeholder="Give them a name and describe their life. e.g., 'Sarah, 35, marketing manager, lives in Austin, loves hiking and coffee shops...'"
          rows={4}
        />
      </FormField>
    </div>
  );
}
