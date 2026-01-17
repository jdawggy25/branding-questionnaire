"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function TimelineSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="When do you need to launch?">
        <Select
          value={watch("timeline.launchTimeline") || ""}
          onChange={(e) =>
            setValue("timeline.launchTimeline", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="asap">ASAP</option>
          <option value="1_month">Within 1 month</option>
          <option value="2_3_months">2-3 months</option>
          <option value="3_6_months">3-6 months</option>
          <option value="6_plus_months">6+ months</option>
          <option value="no_rush">No specific deadline</option>
        </Select>
      </FormField>

      <FormField label="Specific Target Date (if any)">
        <Input
          type="date"
          {...register("timeline.specificDate")}
        />
      </FormField>

      <FormField label="Are there events affecting your timeline?">
        <CheckboxGroup
          options={[
            { value: "holiday_season", label: "Holiday shopping season" },
            { value: "black_friday", label: "Black Friday / Cyber Monday" },
            { value: "product_launch", label: "Product launch" },
            { value: "trade_show", label: "Trade show / Event" },
            { value: "media_feature", label: "Media feature / Press" },
            { value: "peak_season", label: "Industry peak season" },
            { value: "funding", label: "Funding round" },
            { value: "none", label: "No specific events" },
          ]}
          value={watch("timeline.timelineEvents") || []}
          onChange={(values) => setValue("timeline.timelineEvents", values)}
          columns={2}
        />
      </FormField>

      {watch("timeline.timelineEvents")?.length > 0 &&
        !watch("timeline.timelineEvents")?.includes("none") && (
          <FormField label="Event Details">
            <Textarea
              placeholder="Tell us more about the event and its date..."
              rows={2}
              {...register("timeline.timelineEventDetails")}
            />
          </FormField>
        )}

      <FormField label="How flexible is your timeline?">
        <Select
          value={watch("timeline.timelineFlexibility") || ""}
          onChange={(e) =>
            setValue("timeline.timelineFlexibility", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="hard_deadline">Hard deadline - cannot miss</option>
          <option value="somewhat_flexible">Somewhat flexible (1-2 weeks)</option>
          <option value="flexible">Flexible (up to a month)</option>
          <option value="very_flexible">Very flexible</option>
        </Select>
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Budget
        </h3>

        <FormField label="Budget for Website Build">
          <Select
            value={watch("budget.buildBudget") || ""}
            onChange={(e) => setValue("budget.buildBudget", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="under_2500">Under $2,500</option>
            <option value="2500_5000">$2,500 - $5,000</option>
            <option value="5000_10000">$5,000 - $10,000</option>
            <option value="10000_25000">$10,000 - $25,000</option>
            <option value="25000_50000">$25,000 - $50,000</option>
            <option value="50000_plus">$50,000+</option>
            <option value="unsure">Not sure yet</option>
          </Select>
        </FormField>

        <FormField label="Is this budget flexible?" className="mt-4">
          <Select
            value={watch("budget.budgetFlexibility") || ""}
            onChange={(e) =>
              setValue("budget.budgetFlexibility", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="firm">Firm budget - cannot exceed</option>
            <option value="somewhat">Somewhat flexible for the right features</option>
            <option value="flexible">Flexible - quality is priority</option>
          </Select>
        </FormField>

        <FormField label="Are you aware of ongoing costs?" className="mt-4">
          <Select
            value={watch("budget.awareOfOngoingCosts") || ""}
            onChange={(e) =>
              setValue("budget.awareOfOngoingCosts", e.target.value)
            }
          >
            <option value="">Select...</option>
            <option value="yes">Yes, I understand monthly costs</option>
            <option value="somewhat">Somewhat, but want to learn more</option>
            <option value="no">No, please explain</option>
          </Select>
        </FormField>

        <FormField label="Monthly Budget for Apps/Services" className="mt-4">
          <Select
            value={watch("budget.monthlyBudget") || ""}
            onChange={(e) => setValue("budget.monthlyBudget", e.target.value)}
          >
            <option value="">Select...</option>
            <option value="under_100">Under $100/month</option>
            <option value="100_250">$100 - $250/month</option>
            <option value="250_500">$250 - $500/month</option>
            <option value="500_1000">$500 - $1,000/month</option>
            <option value="1000_plus">$1,000+/month</option>
            <option value="unsure">Not sure</option>
          </Select>
        </FormField>

        <FormField label="Budget for Additional Services" className="mt-4">
          <CheckboxGroup
            options={[
              { value: "photography", label: "Product photography" },
              { value: "copywriting", label: "Copywriting" },
              { value: "seo", label: "SEO services" },
              { value: "marketing", label: "Marketing setup" },
              { value: "training", label: "Training" },
              { value: "maintenance", label: "Ongoing maintenance" },
              { value: "none", label: "No additional services needed" },
            ]}
            value={watch("budget.additionalServicesBudget") || []}
            onChange={(values) =>
              setValue("budget.additionalServicesBudget", values)
            }
            columns={2}
          />
        </FormField>
      </div>
    </div>
  );
}
