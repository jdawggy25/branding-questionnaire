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

export function FulfillmentSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Who fulfills your orders?">
        <Select
          value={watch("fulfillment.whoFulfills") || ""}
          onChange={(e) =>
            setValue("fulfillment.whoFulfills", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="myself">I do it myself</option>
          <option value="team">My team/employees</option>
          <option value="3pl">Third-party logistics (3PL)</option>
          <option value="dropship">Dropship suppliers</option>
          <option value="mix">Mix of methods</option>
        </Select>
      </FormField>

      {watch("fulfillment.whoFulfills") === "3pl" && (
        <FormField label="Which fulfillment service?">
          <Input
            placeholder="ShipBob, Fulfillment by Amazon, etc."
            {...register("fulfillment.fulfillmentService")}
          />
        </FormField>
      )}

      <FormField label="What packaging do you use?">
        <CheckboxGroup
          options={[
            { value: "poly_mailers", label: "Poly mailers" },
            { value: "padded_envelopes", label: "Padded envelopes" },
            { value: "boxes", label: "Cardboard boxes" },
            { value: "custom_boxes", label: "Custom branded boxes" },
            { value: "tubes", label: "Tubes" },
            { value: "fragile", label: "Fragile item packaging" },
            { value: "eco_friendly", label: "Eco-friendly packaging" },
          ]}
          value={watch("fulfillment.packagingType") || []}
          onChange={(values) => setValue("fulfillment.packagingType", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Package Extras">
        <CheckboxGroup
          options={[
            { value: "packing_slip", label: "Packing slip" },
            { value: "thank_you_card", label: "Thank you card" },
            { value: "business_card", label: "Business card" },
            { value: "promo_insert", label: "Promotional insert" },
            { value: "samples", label: "Product samples" },
            { value: "branded_tape", label: "Branded tape" },
            { value: "tissue_paper", label: "Tissue paper" },
            { value: "stickers", label: "Stickers" },
          ]}
          value={watch("fulfillment.packageExtras") || []}
          onChange={(values) => setValue("fulfillment.packageExtras", values)}
          columns={2}
        />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Returns Policy
        </h3>

        <div className="space-y-6">
          <FormField label="What is your return policy?">
            <Select
              value={watch("returns.returnPolicy") || ""}
              onChange={(e) =>
                setValue("returns.returnPolicy", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="full_refund">Full refund</option>
              <option value="exchange_only">Exchange only</option>
              <option value="store_credit">Store credit only</option>
              <option value="no_returns">No returns</option>
              <option value="case_by_case">Case by case</option>
            </Select>
          </FormField>

          <FormField label="Return window">
            <Select
              value={watch("returns.returnWindow") || ""}
              onChange={(e) =>
                setValue("returns.returnWindow", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="14_days">14 days</option>
              <option value="30_days">30 days</option>
              <option value="60_days">60 days</option>
              <option value="90_days">90 days</option>
              <option value="1_year">1 year</option>
              <option value="no_limit">No time limit</option>
            </Select>
          </FormField>

          <FormField label="Who pays for return shipping?">
            <Select
              value={watch("returns.returnShippingPayer") || ""}
              onChange={(e) =>
                setValue("returns.returnShippingPayer", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="customer">Customer always pays</option>
              <option value="business">We always pay</option>
              <option value="depends">Depends on reason</option>
              <option value="prepaid_label">We provide prepaid label</option>
            </Select>
          </FormField>

          <FormField label="How do you handle returns?">
            <CheckboxGroup
              options={[
                { value: "inspect", label: "Inspect before refund" },
                { value: "restocking_fee", label: "Restocking fee" },
                { value: "prepaid_labels", label: "Provide prepaid labels" },
                { value: "drop_off", label: "Drop-off locations" },
                { value: "exchanges", label: "Offer exchanges" },
              ]}
              value={watch("returns.returnHandling") || []}
              onChange={(values) => setValue("returns.returnHandling", values)}
              columns={2}
            />
          </FormField>
        </div>
      </div>
    </div>
  );
}
