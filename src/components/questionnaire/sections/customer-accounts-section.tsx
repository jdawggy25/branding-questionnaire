"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function CustomerAccountsSection({ form }: SectionProps) {
  const { watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Should customers create accounts?">
        <Select
          value={watch("customerAccounts.customerAccountRequirement") || ""}
          onChange={(e) =>
            setValue(
              "customerAccounts.customerAccountRequirement",
              e.target.value
            )
          }
        >
          <option value="">Select...</option>
          <option value="required">Required to purchase</option>
          <option value="optional">Optional (guest checkout available)</option>
          <option value="encouraged">Encouraged but not required</option>
          <option value="guest_only">Guest checkout only (no accounts)</option>
        </Select>
      </FormField>

      <FormField label="Sign-up/Login Methods">
        <CheckboxGroup
          options={[
            { value: "email", label: "Email & password" },
            { value: "phone", label: "Phone number" },
            { value: "google", label: "Sign in with Google" },
            { value: "facebook", label: "Sign in with Facebook" },
            { value: "apple", label: "Sign in with Apple" },
            { value: "shop_pay", label: "Shop Pay" },
            { value: "magic_link", label: "Magic link (passwordless)" },
          ]}
          value={watch("customerAccounts.signupLoginMethods") || []}
          onChange={(values) =>
            setValue("customerAccounts.signupLoginMethods", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Customer Account Features">
        <CheckboxGroup
          options={[
            { value: "order_history", label: "Order history" },
            { value: "reorder", label: "One-click reorder" },
            { value: "saved_addresses", label: "Saved addresses" },
            { value: "saved_payment", label: "Saved payment methods" },
            { value: "wishlist", label: "Wishlist / Saved items" },
            { value: "rewards", label: "Rewards points balance" },
            { value: "subscriptions", label: "Manage subscriptions" },
            { value: "returns", label: "Initiate returns" },
            { value: "tracking", label: "Track orders" },
            { value: "preferences", label: "Communication preferences" },
          ]}
          value={watch("customerAccounts.accountFeatures") || []}
          onChange={(values) =>
            setValue("customerAccounts.accountFeatures", values)
          }
          columns={2}
        />
      </FormField>
    </div>
  );
}
