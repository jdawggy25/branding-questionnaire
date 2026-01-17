"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function GoalsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Why do you want a new online store?">
        <CheckboxGroup
          options={[
            { value: "first_store", label: "Starting my first online store" },
            { value: "replace_platform", label: "Replacing current platform" },
            { value: "better_design", label: "Need better design/branding" },
            { value: "more_features", label: "Need more features" },
            { value: "better_performance", label: "Current site is slow/unreliable" },
            { value: "lower_costs", label: "Want to reduce platform costs" },
            { value: "more_control", label: "Want more control/ownership" },
            { value: "scale_business", label: "Ready to scale the business" },
            { value: "professionalism", label: "Need a more professional presence" },
          ]}
          value={watch("goals.reasonsForNewStore") || []}
          onChange={(values) => setValue("goals.reasonsForNewStore", values)}
          columns={2}
        />
      </FormField>

      <FormField
        label="Primary Goal"
        description="If you could only achieve ONE thing with your new store, what would it be?"
      >
        <Textarea
          placeholder="Increase monthly sales by 50%..."
          rows={3}
          {...register("goals.primaryGoal")}
        />
      </FormField>

      <FormField
        label="6-Month Success"
        description="What would make this project a success in 6 months?"
      >
        <Textarea
          placeholder="Consistent sales, positive customer feedback, streamlined operations..."
          rows={3}
          {...register("goals.sixMonthSuccess")}
        />
      </FormField>

      <FormField
        label="2-Year Vision"
        description="Where do you see your online business in 2 years?"
      >
        <Textarea
          placeholder="Expanded product line, international shipping, loyal customer base..."
          rows={3}
          {...register("goals.twoYearSuccess")}
        />
      </FormField>

      <FormField label="Key Metrics You Want to Track">
        <CheckboxGroup
          options={[
            { value: "revenue", label: "Revenue / Sales" },
            { value: "orders", label: "Number of Orders" },
            { value: "aov", label: "Average Order Value" },
            { value: "conversion", label: "Conversion Rate" },
            { value: "traffic", label: "Website Traffic" },
            { value: "customers", label: "New Customers" },
            { value: "returning", label: "Returning Customers" },
            { value: "email_subscribers", label: "Email Subscribers" },
            { value: "social_followers", label: "Social Media Growth" },
            { value: "reviews", label: "Customer Reviews" },
          ]}
          value={watch("goals.keyMetrics") || []}
          onChange={(values) => setValue("goals.keyMetrics", values)}
          columns={2}
        />
      </FormField>
    </div>
  );
}
