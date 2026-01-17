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

export function ShippingMethodsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Which shipping carriers do you use?">
        <CheckboxGroup
          options={[
            { value: "usps", label: "USPS" },
            { value: "ups", label: "UPS" },
            { value: "fedex", label: "FedEx" },
            { value: "dhl", label: "DHL" },
            { value: "canada_post", label: "Canada Post" },
            { value: "local_courier", label: "Local courier" },
            { value: "freight", label: "Freight shipping" },
            { value: "other", label: "Other" },
          ]}
          value={watch("shippingMethods.shippingCarriers") || []}
          onChange={(values) =>
            setValue("shippingMethods.shippingCarriers", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Do you have your own carrier accounts?">
        <Select
          value={watch("shippingMethods.carrierAccounts") || ""}
          onChange={(e) =>
            setValue("shippingMethods.carrierAccounts", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="yes">Yes, with negotiated rates</option>
          <option value="basic">Yes, basic accounts</option>
          <option value="no">No, use default rates</option>
        </Select>
      </FormField>

      <FormField label="Free Shipping Options">
        <CheckboxGroup
          options={[
            { value: "no_free", label: "No free shipping" },
            { value: "all_orders", label: "Free shipping on all orders" },
            { value: "threshold", label: "Free shipping over a threshold" },
            { value: "members", label: "Free for members/subscribers" },
            { value: "certain_products", label: "Free for certain products" },
            { value: "promotional", label: "Promotional/limited time only" },
          ]}
          value={watch("shippingMethods.freeShippingOptions") || []}
          onChange={(values) =>
            setValue("shippingMethods.freeShippingOptions", values)
          }
          columns={2}
        />
      </FormField>

      {watch("shippingMethods.freeShippingOptions")?.includes("threshold") && (
        <FormField label="Free shipping threshold amount">
          <Input
            placeholder="$50"
            {...register("shippingMethods.freeShippingThreshold")}
          />
        </FormField>
      )}

      <FormField label="Flat Rate Shipping Options">
        <CheckboxGroup
          options={[
            { value: "no_flat", label: "No flat rate shipping" },
            { value: "single_flat", label: "Single flat rate for all" },
            { value: "by_zone", label: "Flat rate by zone/region" },
            { value: "by_weight", label: "Flat rate by weight tier" },
            { value: "by_item", label: "Per-item flat rate" },
          ]}
          value={watch("shippingMethods.flatRateOptions") || []}
          onChange={(values) =>
            setValue("shippingMethods.flatRateOptions", values)
          }
          columns={2}
        />
      </FormField>

      {watch("shippingMethods.flatRateOptions")?.includes("single_flat") && (
        <FormField label="Flat rate amount">
          <Input
            placeholder="$5.99"
            {...register("shippingMethods.flatRateAmount")}
          />
        </FormField>
      )}

      <FormField label="Calculated Rate Options">
        <CheckboxGroup
          options={[
            { value: "no_calculated", label: "No calculated rates needed" },
            { value: "real_time", label: "Real-time carrier rates at checkout" },
            { value: "weight_based", label: "Weight-based calculations" },
            { value: "dimension_based", label: "Dimension-based calculations" },
            { value: "price_based", label: "Price/order value based" },
          ]}
          value={watch("shippingMethods.calculatedRateOptions") || []}
          onChange={(values) =>
            setValue("shippingMethods.calculatedRateOptions", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Other Shipping Options">
        <CheckboxGroup
          options={[
            { value: "local_pickup", label: "Local/in-store pickup" },
            { value: "local_delivery", label: "Local delivery" },
            { value: "same_day", label: "Same-day delivery" },
            { value: "scheduled", label: "Scheduled delivery" },
            { value: "curbside", label: "Curbside pickup" },
          ]}
          value={watch("shippingMethods.otherShippingOptions") || []}
          onChange={(values) =>
            setValue("shippingMethods.otherShippingOptions", values)
          }
          columns={2}
        />
      </FormField>

      {watch("shippingMethods.otherShippingOptions")?.includes(
        "local_delivery"
      ) && (
        <FormField label="Local delivery fee">
          <Input
            placeholder="$10"
            {...register("shippingMethods.localDeliveryFee")}
          />
        </FormField>
      )}

      <FormField label="Shipping Speeds to Offer">
        <CheckboxGroup
          options={[
            { value: "economy", label: "Economy (5-10 days)" },
            { value: "standard", label: "Standard (3-7 days)" },
            { value: "expedited", label: "Expedited (2-3 days)" },
            { value: "overnight", label: "Overnight / Next day" },
            { value: "same_day", label: "Same day" },
          ]}
          value={watch("shippingMethods.shippingSpeeds") || []}
          onChange={(values) =>
            setValue("shippingMethods.shippingSpeeds", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
