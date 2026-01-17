"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface ShortSectionProps {
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortTimelineBudgetSection({ form }: ShortSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="When do you need to launch?">
        <Select
          value={watch("timelineBudget.launchTimeline") || ""}
          onChange={(e) =>
            setValue("timelineBudget.launchTimeline", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="asap">ASAP</option>
          <option value="1_month">Within 1 month</option>
          <option value="2_3_months">2-3 months</option>
          <option value="3_6_months">3-6 months</option>
          <option value="no_rush">No specific deadline</option>
        </Select>
      </FormField>

      <FormField label="Specific Target Date (if any)">
        <Input type="date" {...register("timelineBudget.specificDate")} />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Budget
        </h3>

        <FormField label="Budget for Website Build">
          <Select
            value={watch("timelineBudget.buildBudget") || ""}
            onChange={(e) =>
              setValue("timelineBudget.buildBudget", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="under_2500">Under $2,500</option>
            <option value="2500_5000">$2,500 - $5,000</option>
            <option value="5000_10000">$5,000 - $10,000</option>
            <option value="10000_25000">$10,000 - $25,000</option>
            <option value="25000_plus">$25,000+</option>
            <option value="unsure">Not sure yet</option>
          </Select>
        </FormField>

        <FormField label="Is this budget flexible?" className="mt-4">
          <Select
            value={watch("timelineBudget.budgetFlexibility") || ""}
            onChange={(e) =>
              setValue("timelineBudget.budgetFlexibility", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="firm">Firm budget - cannot exceed</option>
            <option value="somewhat">Somewhat flexible for the right features</option>
            <option value="flexible">Flexible - quality is priority</option>
          </Select>
        </FormField>
      </div>
    </div>
  );
}
