"use client";

import { UseFormReturn } from "react-hook-form";
import { BrandingData } from "@/lib/branding/branding-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

interface BrandingTimelineBudgetSectionProps {
  form: UseFormReturn<BrandingData>;
}

export function BrandingTimelineBudgetSection({ form }: BrandingTimelineBudgetSectionProps) {
  const { register, watch } = form;
  const hasDeadline = watch("brandingTimelineBudget.projectTimeline");

  return (
    <div className="space-y-6">
      <FormField label="What is your ideal timeline for this project?">
        <Select {...register("brandingTimelineBudget.projectTimeline")}>
          <option value="">Select...</option>
          <option value="asap">ASAP - Rush project</option>
          <option value="2-weeks">Within 2 weeks</option>
          <option value="1-month">Within 1 month</option>
          <option value="2-months">Within 2 months</option>
          <option value="3-months">Within 3 months</option>
          <option value="flexible">Flexible - No rush</option>
          <option value="specific">I have a specific deadline</option>
        </Select>
      </FormField>

      {hasDeadline === "specific" && (
        <FormField label="What is your deadline?">
          <Input
            {...register("brandingTimelineBudget.specificDeadline")}
            type="date"
          />
        </FormField>
      )}

      {(hasDeadline === "asap" || hasDeadline === "specific") && (
        <FormField label="Why is this deadline important?">
          <Textarea
            {...register("brandingTimelineBudget.deadlineReason")}
            placeholder="e.g., product launch, event, investor meeting..."
            rows={2}
          />
        </FormField>
      )}

      <FormField label="How flexible is your timeline?">
        <Select {...register("brandingTimelineBudget.timelineFlexibility")}>
          <option value="">Select...</option>
          <option value="very-flexible">Very flexible - Quality over speed</option>
          <option value="somewhat-flexible">Somewhat flexible - Some wiggle room</option>
          <option value="firm">Firm - Must meet deadline</option>
          <option value="critical">Critical - Absolutely cannot miss</option>
        </Select>
      </FormField>

      <FormField label="What is your budget range for this project?">
        <Select {...register("brandingTimelineBudget.budgetRange")}>
          <option value="">Select...</option>
          <option value="under-1k">Under $1,000</option>
          <option value="1k-2.5k">$1,000 - $2,500</option>
          <option value="2.5k-5k">$2,500 - $5,000</option>
          <option value="5k-10k">$5,000 - $10,000</option>
          <option value="10k-25k">$10,000 - $25,000</option>
          <option value="25k-50k">$25,000 - $50,000</option>
          <option value="50k-plus">$50,000+</option>
          <option value="discuss">Prefer to discuss</option>
        </Select>
      </FormField>

      <FormField label="How flexible is your budget?">
        <Select {...register("brandingTimelineBudget.budgetFlexibility")}>
          <option value="">Select...</option>
          <option value="very-flexible">Very flexible for the right solution</option>
          <option value="somewhat-flexible">Some flexibility (+/- 20%)</option>
          <option value="firm">Firm budget</option>
          <option value="tight">Tight budget - need to maximize value</option>
        </Select>
      </FormField>

      <FormField label="What is the priority level of this project?">
        <Select {...register("brandingTimelineBudget.priorityLevel")}>
          <option value="">Select...</option>
          <option value="critical">Critical - Top business priority</option>
          <option value="high">High - Important upcoming initiative</option>
          <option value="medium">Medium - Part of planned improvements</option>
          <option value="low">Low - Nice to have when time allows</option>
        </Select>
      </FormField>

      <FormField label="Who is the decision-maker for this project?">
        <Select {...register("brandingTimelineBudget.decisionMaker")}>
          <option value="">Select...</option>
          <option value="me">Me - I make the final call</option>
          <option value="partner">Me and my business partner</option>
          <option value="team">A small team/committee</option>
          <option value="executive">Executive/leadership team</option>
          <option value="board">Board of directors</option>
        </Select>
      </FormField>

      <FormField label="Who else will be involved in the approval process?">
        <Textarea
          {...register("brandingTimelineBudget.stakeholders")}
          placeholder="List anyone else who will provide input or approval"
          rows={2}
        />
      </FormField>

      <FormField label="Describe your typical approval process">
        <Textarea
          {...register("brandingTimelineBudget.approvalProcess")}
          placeholder="How do design decisions get made at your company? How many rounds of revisions do you typically need?"
          rows={3}
        />
      </FormField>
    </div>
  );
}
