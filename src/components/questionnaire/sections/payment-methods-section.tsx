"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function PaymentMethodsSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Credit/Debit Cards">
        <CheckboxGroup
          options={[
            { value: "visa", label: "Visa" },
            { value: "mastercard", label: "Mastercard" },
            { value: "amex", label: "American Express" },
            { value: "discover", label: "Discover" },
          ]}
          value={watch("paymentMethods.creditDebitCards") || []}
          onChange={(values) =>
            setValue("paymentMethods.creditDebitCards", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Digital Wallets">
        <CheckboxGroup
          options={[
            { value: "apple_pay", label: "Apple Pay" },
            { value: "google_pay", label: "Google Pay" },
            { value: "paypal", label: "PayPal" },
            { value: "venmo", label: "Venmo" },
            { value: "amazon_pay", label: "Amazon Pay" },
            { value: "shop_pay", label: "Shop Pay" },
          ]}
          value={watch("paymentMethods.digitalWallets") || []}
          onChange={(values) =>
            setValue("paymentMethods.digitalWallets", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Buy Now, Pay Later Options">
        <CheckboxGroup
          options={[
            { value: "affirm", label: "Affirm" },
            { value: "klarna", label: "Klarna" },
            { value: "afterpay", label: "Afterpay" },
            { value: "sezzle", label: "Sezzle" },
            { value: "zip", label: "Zip (Quadpay)" },
            { value: "none", label: "Not interested in BNPL" },
          ]}
          value={watch("paymentMethods.buyNowPayLater") || []}
          onChange={(values) =>
            setValue("paymentMethods.buyNowPayLater", values)
          }
          columns={2}
        />
      </FormField>

      <FormField label="Other Payment Methods">
        <CheckboxGroup
          options={[
            { value: "bank_transfer", label: "Bank transfer / ACH" },
            { value: "crypto", label: "Cryptocurrency" },
            { value: "invoice", label: "Invoice / Net terms (B2B)" },
            { value: "cod", label: "Cash on delivery" },
            { value: "check", label: "Check / Money order" },
            { value: "purchase_order", label: "Purchase orders" },
          ]}
          value={watch("paymentMethods.otherPaymentMethods") || []}
          onChange={(values) =>
            setValue("paymentMethods.otherPaymentMethods", values)
          }
          columns={2}
        />
      </FormField>

      <FormField
        label="Existing Payment Processor"
        description="If you already have a payment processor, which one?"
      >
        <Input
          placeholder="Stripe, Square, PayPal, etc."
          {...register("paymentMethods.existingPaymentProcessor")}
        />
      </FormField>
    </div>
  );
}
