"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Textarea } from "@/components/ui/textarea";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function ProductTypesSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="What types of products or services do you sell?">
        <CheckboxGroup
          options={[
            { value: "physical", label: "Physical Products (shipped to customers)" },
            { value: "digital", label: "Digital Products (downloads, files)" },
            { value: "services", label: "Services (consultations, appointments)" },
            { value: "subscriptions", label: "Subscription Boxes / Recurring Products" },
            { value: "gift_cards", label: "Gift Cards" },
            { value: "bundles", label: "Product Bundles / Kits" },
            { value: "custom_made", label: "Custom/Made-to-Order Items" },
            { value: "dropship", label: "Dropshipped Products" },
          ]}
          value={watch("productTypes.whatYouSell") || []}
          onChange={(values) => setValue("productTypes.whatYouSell", values)}
          columns={2}
        />
      </FormField>

      <FormField
        label="Describe Your Main Products/Services"
        description="What are your best sellers or primary offerings?"
      >
        <Textarea
          placeholder="Our main products are handcrafted leather wallets and bags. Best sellers include the Classic Bifold Wallet and the Everyday Tote..."
          rows={4}
          {...register("productTypes.mainProductsDescription")}
        />
      </FormField>

      <FormField
        label="Product Categories"
        description="How do you organize your products? List main categories."
      >
        <Textarea
          placeholder="Wallets, Bags, Accessories, Gift Sets..."
          rows={3}
          {...register("productTypes.productCategories")}
        />
      </FormField>
    </div>
  );
}
