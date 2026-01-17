"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function SpecialProductFeaturesSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Special Purchasing Options Needed">
        <CheckboxGroup
          options={[
            { value: "preorder", label: "Pre-orders (sell before available)" },
            { value: "backorder", label: "Backorders (sell when out of stock)" },
            { value: "made_to_order", label: "Made-to-order products" },
            { value: "deposit", label: "Deposit/partial payment options" },
            { value: "quote_request", label: "Request a quote" },
            { value: "bulk_order", label: "Bulk/wholesale ordering" },
            { value: "min_quantity", label: "Minimum order quantities" },
            { value: "max_quantity", label: "Maximum order quantities" },
          ]}
          value={watch("specialProductFeatures.purchasingOptions") || []}
          onChange={(values) =>
            setValue("specialProductFeatures.purchasingOptions", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Product Customization Options">
        <CheckboxGroup
          options={[
            { value: "text_engraving", label: "Text engraving/personalization" },
            { value: "monogram", label: "Monogramming" },
            { value: "color_picker", label: "Custom color selection" },
            { value: "image_upload", label: "Customer image upload" },
            { value: "custom_sizing", label: "Custom sizing/measurements" },
            { value: "build_your_own", label: "Build-your-own products" },
            { value: "gift_message", label: "Gift messages" },
            { value: "gift_wrap", label: "Gift wrapping options" },
          ]}
          value={watch("specialProductFeatures.customizationOptions") || []}
          onChange={(values) =>
            setValue("specialProductFeatures.customizationOptions", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Subscription/Recurring Options">
        <CheckboxGroup
          options={[
            { value: "subscribe_save", label: "Subscribe & save discounts" },
            { value: "subscription_box", label: "Subscription boxes" },
            { value: "auto_replenish", label: "Auto-replenishment" },
            { value: "membership", label: "Membership products" },
            { value: "recurring_service", label: "Recurring service payments" },
          ]}
          value={watch("specialProductFeatures.subscriptionOptions") || []}
          onChange={(values) =>
            setValue("specialProductFeatures.subscriptionOptions", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Product Display Features">
        <CheckboxGroup
          options={[
            { value: "badges", label: "Product badges (New, Sale, Bestseller)" },
            { value: "countdown", label: "Countdown timers (limited time)" },
            { value: "stock_indicator", label: "Stock level indicators (Only 3 left!)" },
            { value: "size_guide", label: "Size guides/charts" },
            { value: "compare", label: "Product comparison" },
            { value: "recently_viewed", label: "Recently viewed products" },
            { value: "related_products", label: "Related products" },
            { value: "bundle_builder", label: "Bundle builder" },
            { value: "quick_view", label: "Quick view modal" },
            { value: "zoom", label: "Image zoom on hover" },
          ]}
          value={watch("specialProductFeatures.displayFeatures") || []}
          onChange={(values) =>
            setValue("specialProductFeatures.displayFeatures", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
