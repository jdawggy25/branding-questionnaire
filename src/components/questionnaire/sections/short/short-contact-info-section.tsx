"use client";

import { UseFormReturn } from "react-hook-form";
import { ShortQuestionnaireData } from "@/lib/short-questionnaire-schema";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";

interface ShortSectionProps {
  form: UseFormReturn<ShortQuestionnaireData>;
}

export function ShortContactInfoSection({ form }: ShortSectionProps) {
  const { register } = form;

  return (
    <div className="space-y-6">
      <FormField label="Full Name" required>
        <Input
          placeholder="Your full name"
          {...register("contactInfo.fullName")}
        />
      </FormField>

      <FormField label="Business Name" required>
        <Input
          placeholder="Your brand or business name"
          {...register("contactInfo.businessName")}
        />
      </FormField>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField label="Email" required>
          <Input
            type="email"
            placeholder="you@example.com"
            {...register("contactInfo.businessEmail")}
          />
        </FormField>

        <FormField label="Phone Number">
          <Input
            type="tel"
            placeholder="(555) 123-4567"
            {...register("contactInfo.phone")}
          />
        </FormField>
      </div>

      <FormField label="Current Website (if any)">
        <Input
          placeholder="https://yoursite.com"
          {...register("contactInfo.currentWebsite")}
        />
      </FormField>
    </div>
  );
}
