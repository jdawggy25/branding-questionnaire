"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function DiscountsSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Will you offer coupon codes?">
        <Select
          value={watch("discounts.offerCouponCodes") || ""}
          onChange={(e) =>
            setValue("discounts.offerCouponCodes", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes, frequently</option>
          <option value="sometimes">Sometimes / Occasionally</option>
          <option value="rarely">Rarely</option>
          <option value="no">No</option>
        </Select>
      </FormField>

      <FormField label="What types of discounts do you need?">
        <CheckboxGroup
          options={[
            { value: "percentage", label: "Percentage off entire order" },
            { value: "dollar_amount", label: "Fixed dollar amount off" },
            { value: "free_shipping", label: "Free shipping codes" },
            { value: "product_specific", label: "Product-specific discounts" },
            { value: "category_specific", label: "Category-specific discounts" },
            { value: "first_purchase", label: "First purchase discount" },
            { value: "referral", label: "Referral codes" },
            { value: "influencer", label: "Influencer/affiliate codes" },
          ]}
          value={watch("discounts.discountTypes") || []}
          onChange={(values) => setValue("discounts.discountTypes", values)}
          columns={2}
        />
      </FormField>

      <FormField label="What discount restrictions do you need?">
        <CheckboxGroup
          options={[
            { value: "min_purchase", label: "Minimum purchase amount" },
            { value: "usage_limit", label: "Total usage limits" },
            { value: "one_per_customer", label: "One per customer" },
            { value: "date_range", label: "Valid date ranges" },
            { value: "exclude_products", label: "Exclude certain products" },
            { value: "exclude_sale", label: "Exclude sale items" },
            { value: "new_customers", label: "New customers only" },
            { value: "specific_products", label: "Specific products only" },
          ]}
          value={watch("discounts.discountRestrictions") || []}
          onChange={(values) =>
            setValue("discounts.discountRestrictions", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Do you want automatic discounts?">
        <Select
          value={watch("discounts.automaticDiscounts") || ""}
          onChange={(e) =>
            setValue("discounts.automaticDiscounts", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes, auto-apply at checkout</option>
          <option value="some">For some promotions</option>
          <option value="no">No, only manual codes</option>
        </Select>
      </FormField>
    </div>
  );
}
