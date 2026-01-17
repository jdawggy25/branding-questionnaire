"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function PricingStructureSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <FormField label="Lowest Product Price">
          <Input
            placeholder="$10"
            {...register("pricingStructure.lowestPrice")}
          />
        </FormField>

        <FormField label="Average Product Price">
          <Input
            placeholder="$50"
            {...register("pricingStructure.averagePrice")}
          />
        </FormField>

        <FormField label="Highest Product Price">
          <Input
            placeholder="$500"
            {...register("pricingStructure.highestPrice")}
          />
        </FormField>
      </div>

      <FormField label="How do you determine your prices?">
        <Select
          value={watch("pricingStructure.pricingMethod") || ""}
          onChange={(e) =>
            setValue("pricingStructure.pricingMethod", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="cost_plus">Cost plus markup</option>
          <option value="competitive">Competitive pricing</option>
          <option value="value_based">Value-based pricing</option>
          <option value="msrp">MSRP / Manufacturer suggested</option>
          <option value="dynamic">Dynamic pricing</option>
        </Select>
      </FormField>

      <FormField label="Do you have different pricing for different customers?">
        <CheckboxGroup
          options={[
            { value: "no_difference", label: "No, same price for everyone" },
            { value: "wholesale", label: "Wholesale/B2B pricing" },
            { value: "vip", label: "VIP/loyalty member pricing" },
            { value: "trade", label: "Trade/professional pricing" },
            { value: "regional", label: "Regional/geographic pricing" },
            { value: "contract", label: "Contract/negotiated pricing" },
          ]}
          value={watch("pricingStructure.differentCustomerPricing") || []}
          onChange={(values) =>
            setValue("pricingStructure.differentCustomerPricing", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Do you offer quantity/volume pricing?">
        <Select
          value={watch("pricingStructure.quantityTiers") || ""}
          onChange={(e) =>
            setValue("pricingStructure.quantityTiers", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="no">No quantity discounts</option>
          <option value="simple">Simple (buy 2+ get discount)</option>
          <option value="tiered">Tiered pricing (multiple levels)</option>
          <option value="complex">Complex volume pricing</option>
        </Select>
      </FormField>

      <FormField label="What types of promotions do you run?">
        <CheckboxGroup
          options={[
            { value: "percentage_off", label: "Percentage off (20% off)" },
            { value: "dollar_off", label: "Dollar amount off ($10 off)" },
            { value: "bogo", label: "Buy one get one (BOGO)" },
            { value: "free_gift", label: "Free gift with purchase" },
            { value: "bundle_discount", label: "Bundle discounts" },
            { value: "flash_sales", label: "Flash sales / Limited time" },
            { value: "seasonal", label: "Seasonal sales" },
            { value: "clearance", label: "Clearance pricing" },
          ]}
          value={watch("pricingStructure.promotionTypes") || []}
          onChange={(values) =>
            setValue("pricingStructure.promotionTypes", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
