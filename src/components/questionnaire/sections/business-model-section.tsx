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

export function BusinessModelSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField
        label="Describe Your Ideal Customer"
        description="Who is your target audience? Be as specific as possible."
      >
        <Textarea
          placeholder="Women aged 25-45 who value sustainable fashion..."
          rows={3}
          {...register("businessModel.idealCustomer")}
        />
      </FormField>

      <FormField label="Who do you primarily sell to?">
        <Select
          value={watch("businessModel.primarySellTo") || ""}
          onChange={(e) =>
            setValue("businessModel.primarySellTo", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="b2c">Consumers (B2C)</option>
          <option value="b2b">Businesses (B2B)</option>
          <option value="both">Both Consumers and Businesses</option>
        </Select>
      </FormField>

      <FormField label="Customer Age Groups">
        <CheckboxGroup
          options={[
            { value: "under_18", label: "Under 18" },
            { value: "18_24", label: "18-24" },
            { value: "25_34", label: "25-34" },
            { value: "35_44", label: "35-44" },
            { value: "45_54", label: "45-54" },
            { value: "55_64", label: "55-64" },
            { value: "65_plus", label: "65+" },
            { value: "all_ages", label: "All Ages" },
          ]}
          value={watch("businessModel.customerAgeGroup") || []}
          onChange={(values) =>
            setValue("businessModel.customerAgeGroup", values)
          }
          columns={3}
        />
      </FormField>

      <FormField label="Customer Income Level">
        <Select
          value={watch("businessModel.customerIncomeLevel") || ""}
          onChange={(e) =>
            setValue("businessModel.customerIncomeLevel", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="budget">Budget-conscious</option>
          <option value="middle">Middle income</option>
          <option value="affluent">Affluent</option>
          <option value="luxury">Luxury / High-end</option>
          <option value="mixed">Mixed / All income levels</option>
        </Select>
      </FormField>

      <FormField label="Where are your customers located?">
        <Select
          value={watch("businessModel.customerLocation") || ""}
          onChange={(e) =>
            setValue("businessModel.customerLocation", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="local">Local / Regional</option>
          <option value="national">National (one country)</option>
          <option value="international">International</option>
        </Select>
      </FormField>

      {watch("businessModel.customerLocation") === "international" && (
        <FormField label="Primary Countries You Sell To">
          <Input
            placeholder="USA, Canada, UK, Australia..."
            {...register("businessModel.customerLocationCountries")}
          />
        </FormField>
      )}

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Competitors
        </h3>
        <p className="text-sm text-[var(--foreground-muted)] mb-4">
          Tell us about your main competitors so we understand your market.
        </p>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Competitor 1 Name">
              <Input
                placeholder="Company name"
                {...register("businessModel.competitor1Name")}
              />
            </FormField>
            <FormField label="Competitor 1 Website">
              <Input
                placeholder="https://..."
                {...register("businessModel.competitor1Website")}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Competitor 2 Name">
              <Input
                placeholder="Company name"
                {...register("businessModel.competitor2Name")}
              />
            </FormField>
            <FormField label="Competitor 2 Website">
              <Input
                placeholder="https://..."
                {...register("businessModel.competitor2Website")}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Competitor 3 Name">
              <Input
                placeholder="Company name"
                {...register("businessModel.competitor3Name")}
              />
            </FormField>
            <FormField label="Competitor 3 Website">
              <Input
                placeholder="https://..."
                {...register("businessModel.competitor3Website")}
              />
            </FormField>
          </div>
        </div>
      </div>

      <FormField
        label="What Makes You Different?"
        description="Your unique selling proposition - why should customers choose you?"
      >
        <Textarea
          placeholder="We source all materials locally and each piece is handmade..."
          rows={3}
          {...register("businessModel.uniqueSellingProposition")}
        />
      </FormField>

      <FormField label="Your Competitive Advantages">
        <CheckboxGroup
          options={[
            { value: "price", label: "Lower prices" },
            { value: "quality", label: "Higher quality" },
            { value: "unique", label: "Unique/exclusive products" },
            { value: "service", label: "Better customer service" },
            { value: "shipping", label: "Faster/free shipping" },
            { value: "local", label: "Local / Made in USA" },
            { value: "sustainable", label: "Sustainable / Eco-friendly" },
            { value: "customization", label: "Customization options" },
            { value: "expertise", label: "Industry expertise" },
            { value: "selection", label: "Wider selection" },
          ]}
          value={watch("businessModel.competitiveAdvantages") || []}
          onChange={(values) =>
            setValue("businessModel.competitiveAdvantages", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Price Positioning">
        <Select
          value={watch("businessModel.pricePositioning") || ""}
          onChange={(e) =>
            setValue("businessModel.pricePositioning", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="budget">Budget / Value-focused</option>
          <option value="mid_range">Mid-range / Competitive</option>
          <option value="premium">Premium</option>
          <option value="luxury">Luxury / High-end</option>
        </Select>
      </FormField>
    </div>
  );
}
