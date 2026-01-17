"use client";

import { UseFormReturn } from "react-hook-form";
import { QuestionnaireData } from "@/lib/questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

interface SectionProps {
  form: UseFormReturn<QuestionnaireData>;
}

export function CurrencySection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Primary Currency">
        <Select
          value={watch("currency.primaryCurrency") || ""}
          onChange={(e) =>
            setValue("currency.primaryCurrency", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="USD">USD - US Dollar</option>
          <option value="CAD">CAD - Canadian Dollar</option>
          <option value="EUR">EUR - Euro</option>
          <option value="GBP">GBP - British Pound</option>
          <option value="AUD">AUD - Australian Dollar</option>
          <option value="other">Other</option>
        </Select>
      </FormField>

      <FormField label="Do you need to display multiple currencies?">
        <Select
          value={watch("currency.multiCurrency") || ""}
          onChange={(e) =>
            setValue("currency.multiCurrency", e.target.value)
          }
        >
          <option value="">Select...</option>
          <option value="no">No, single currency only</option>
          <option value="display_only">Yes, display only (prices shown in multiple currencies)</option>
          <option value="full">Yes, full multi-currency checkout</option>
        </Select>
      </FormField>

      {(watch("currency.multiCurrency") === "display_only" ||
        watch("currency.multiCurrency") === "full") && (
        <>
          <FormField label="Which additional currencies?">
            <Input
              placeholder="EUR, GBP, CAD, AUD..."
              {...register("currency.additionalCurrencies")}
            />
          </FormField>

          <FormField label="Currency conversion method">
            <Select
              value={watch("currency.currencyConversion") || ""}
              onChange={(e) =>
                setValue("currency.currencyConversion", e.target.value)
              }
            >
              <option value="">Select...</option>
              <option value="automatic">Automatic (real-time rates)</option>
              <option value="manual">Manual (you set rates)</option>
              <option value="fixed">Fixed conversion rates</option>
            </Select>
          </FormField>
        </>
      )}
    </div>
  );
}
