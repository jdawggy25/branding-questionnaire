"use client";

import { UseFormReturn } from "react-hook-form";
import { SaasData } from "@/lib/saas/saas-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<SaasData>;
}

export function SaasGoalsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Primary website purpose">
        <CheckboxGroup
          options={[
            { value: "signups", label: "Drive sign-ups" },
            { value: "trials", label: "Get free trial users" },
            { value: "demos", label: "Book demo calls" },
            { value: "leads", label: "Generate leads (MQLs)" },
            { value: "sales", label: "Direct sales/purchases" },
            { value: "brand", label: "Build brand awareness" },
            { value: "hiring", label: "Attract talent" },
            { value: "investors", label: "Attract investors" },
          ]}
          value={watch("saasGoals.websitePurpose") || []}
          onChange={(values) => setValue("saasGoals.websitePurpose", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What's your #1 goal for the website?">
        <Input
          {...register("saasGoals.primaryGoal")}
          placeholder="The single most important outcome"
        />
      </FormField>

      <FormField label="How will you measure success?">
        <CheckboxGroup
          options={[
            { value: "signups", label: "Sign-up rate" },
            { value: "trials", label: "Trial starts" },
            { value: "demos", label: "Demo requests" },
            { value: "mqls", label: "Marketing qualified leads" },
            { value: "traffic", label: "Website traffic" },
            { value: "conversion", label: "Visitor to trial conversion" },
            { value: "time-on-site", label: "Time on site" },
            { value: "bounce", label: "Bounce rate" },
          ]}
          value={watch("saasGoals.successMeasures") || []}
          onChange={(values) => setValue("saasGoals.successMeasures", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Who is your target audience?">
        <Textarea
          {...register("saasGoals.targetAudience")}
          placeholder="Who visits your site? Decision makers, end users, developers, etc."
        />
      </FormField>

      <FormField label="SaaS websites you admire">
        <Textarea
          {...register("saasGoals.competitorSites")}
          placeholder="List websites with designs or experiences you'd like to emulate"
        />
      </FormField>
    </div>
  );
}
