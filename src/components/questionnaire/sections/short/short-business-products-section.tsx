"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface ShortSectionProps {
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortBusinessProductsSection({ form }: ShortSectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField
        label="Describe Your Business"
        description="What do you sell and what makes your brand unique?"
      >
        <Textarea
          placeholder="We're a clothing brand focused on..."
          rows={4}
          {...register("businessProducts.businessDescription")}
        />
      </FormField>

      <FormField label="Where do you currently sell?">
        <CheckboxGroup
          options={[
            { value: "in_person", label: "In-person / Pop-ups" },
            { value: "social_media", label: "Social Media" },
            { value: "website", label: "Current Website" },
            { value: "etsy", label: "Etsy / Marketplaces" },
            { value: "wholesale", label: "Wholesale" },
            { value: "nowhere_yet", label: "Nowhere yet - just starting" },
          ]}
          value={watch("businessProducts.currentSalesChannels") || []}
          onChange={(values) =>
            setValue("businessProducts.currentSalesChannels", values)
          }
          columns={2}
        />
      </FormField>

      <div className="pt-4 border-t border-[var(--border)]">
        <h3 className="text-lg font-medium text-[var(--foreground)] mb-4">
          Your Products
        </h3>

        <FormField label="What types of products will you sell?">
          <CheckboxGroup
            options={[
              { value: "clothing", label: "Clothing / Apparel" },
              { value: "accessories", label: "Accessories" },
              { value: "footwear", label: "Footwear" },
              { value: "custom_made", label: "Custom / Made-to-order" },
              { value: "bundles", label: "Bundles / Sets" },
              { value: "gift_cards", label: "Gift Cards" },
            ]}
            value={watch("businessProducts.whatYouSell") || []}
            onChange={(values) =>
              setValue("businessProducts.whatYouSell", values)
            }
            columns={2}
          />
        </FormField>

        <FormField
          label="Describe Your Main Products"
          description="What are your signature items?"
          className="mt-4"
        >
          <Textarea
            placeholder="T-shirts, hoodies, hats, etc. Our best sellers are..."
            rows={3}
            {...register("businessProducts.mainProductsDescription")}
          />
        </FormField>

        <FormField
          label="Product Categories"
          description="How will you organize your products?"
          className="mt-4"
        >
          <Textarea
            placeholder="Tops, Bottoms, Accessories, New Arrivals..."
            rows={2}
            {...register("businessProducts.productCategories")}
          />
        </FormField>
      </div>
    </div>
  );
}
